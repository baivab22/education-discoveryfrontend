'use client'

import { useMemo, useState } from 'react'
import { useSelector } from 'react-redux'
import {
  ExternalLink,
  FileArchive,
  FileImage,
  FileSpreadsheet,
  FileText,
  Heart
} from 'lucide-react'
import { motion } from 'framer-motion'
import { toggleMaterialHeart } from '../action'
import { getMaterialFileUrl, getMaterialOpenUrl } from '../materialAccess'
import { useToast } from '@/hooks/use-toast'

const FILE_TYPES = [
  {
    test: /\.(pdf)$/i,
    label: 'PDF',
    color: 'bg-rose-50 text-rose-600',
    Icon: FileText
  },
  {
    test: /\.(doc|docx|rtf|odt)$/i,
    label: 'DOC',
    color: 'bg-blue-50 text-blue-600',
    Icon: FileText
  },
  {
    test: /\.(ppt|pptx|key)$/i,
    label: 'Slides',
    color: 'bg-orange-50 text-orange-600',
    Icon: FileText
  },
  {
    test: /\.(xls|xlsx|csv)$/i,
    label: 'Sheet',
    color: 'bg-emerald-50 text-emerald-600',
    Icon: FileSpreadsheet
  },
  {
    test: /\.(png|jpg|jpeg|gif|webp)$/i,
    label: 'Image',
    color: 'bg-violet-50 text-violet-600',
    Icon: FileImage
  },
  {
    test: /\.(zip|rar|7z)$/i,
    label: 'Archive',
    color: 'bg-slate-100 text-slate-600',
    Icon: FileArchive
  }
]

const DEFAULT_FILE_TYPE = {
  label: 'File',
  color: 'bg-gray-100 text-gray-500',
  Icon: FileText
}

const resolveFileType = (material) => {
  const url = getMaterialFileUrl(material)
  const match = FILE_TYPES.find((type) => type.test.test(url || ''))
  if (match) return match

  const label = String(material?.resource_label || '').toLowerCase()
  if (label.includes('syllabus'))
    return { ...DEFAULT_FILE_TYPE, label: 'Syllabus' }
  if (label.includes('question'))
    return { ...DEFAULT_FILE_TYPE, label: 'Question paper' }
  if (label.includes('textbook'))
    return { ...DEFAULT_FILE_TYPE, label: 'Textbook' }
  if (label.includes('note')) return { ...DEFAULT_FILE_TYPE, label: 'Notes' }
  return DEFAULT_FILE_TYPE
}

export default function MaterialRow({ material }) {
  const { toast } = useToast()
  const user = useSelector((state) => state.user?.data)

  const role = useMemo(() => {
    const value = user?.role || user?.roles
    if (!value) return {}
    if (typeof value === 'object') return value
    try {
      return JSON.parse(value)
    } catch {
      return {}
    }
  }, [user])

  const isStudent = role?.student === true
  const openUrl = getMaterialOpenUrl(material)
  const fileType = resolveFileType(material)
  const Icon = fileType.Icon

  const [isHearted, setIsHearted] = useState(Boolean(material.is_hearted))
  const [heartsCount, setHeartsCount] = useState(material.hearts_count || 0)
  const [isToggling, setIsToggling] = useState(false)

  const handleToggleHeart = async (event) => {
    event.preventDefault()
    event.stopPropagation()

    if (!user) {
      toast({
        title: 'Login required',
        description: 'Please log in to save this resource.'
      })
      return
    }
    if (!isStudent) {
      toast({
        title: 'Students only',
        description: 'Only student accounts can save resources.'
      })
      return
    }

    setIsToggling(true)
    const previousHearted = isHearted
    const previousCount = heartsCount
    setIsHearted(!previousHearted)
    setHeartsCount(previousHearted ? previousCount - 1 : previousCount + 1)

    try {
      const result = await toggleMaterialHeart(material.id)
      if (result && result.success === false) throw new Error(result.message)
      if (result?.data) {
        setIsHearted(result.data.is_hearted)
        setHeartsCount(result.data.hearts_count)
      }
    } catch (error) {
      setIsHearted(previousHearted)
      setHeartsCount(previousCount)
      toast({
        variant: 'destructive',
        title: 'Could not save',
        description: error.message || 'Please try again.'
      })
    } finally {
      setIsToggling(false)
    }
  }

  const handleOpen = () => {
    if (!openUrl) {
      toast({
        title: 'File not ready yet',
        description:
          'This resource has not been uploaded yet. Please check back soon.'
      })
      return
    }
    window.open(openUrl, '_blank', 'noopener,noreferrer')
  }

  const handleRowClick = (event) => {
    if (event.target.closest('button,a,input')) return
    handleOpen()
  }

  return (
    <motion.div
      id={`material-${material.id}`}
      initial={{ opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.18 }}
      onClick={handleRowClick}
      className={`group flex flex-col gap-3 rounded-xl border border-transparent p-3 transition-all sm:flex-row sm:items-center sm:justify-between ${
        openUrl
          ? 'cursor-pointer hover:border-[#1E7167]/15 hover:bg-[#1E7167]/[0.03]'
          : 'hover:border-gray-100 hover:bg-gray-50/80'
      }`}
    >
      <div className='flex min-w-0 flex-1 items-start gap-3'>
        <span
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${fileType.color}`}
          aria-hidden
        >
          <Icon size={17} />
        </span>

        <div className='min-w-0 flex-1'>
          <div className='flex flex-wrap items-center gap-2'>
            <button
              type='button'
              onClick={handleOpen}
              className='truncate text-left text-sm font-bold text-gray-800 underline-offset-2 transition-colors hover:text-[#1E7167] hover:underline'
              title={material.title}
            >
              {material.title}
            </button>
            <span className='shrink-0 rounded-md border border-gray-200 bg-white px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-gray-500'>
              {fileType.label}
            </span>
            {material.resource_label &&
            material.resource_label.toLowerCase() !==
              fileType.label.toLowerCase() ? (
              <span className='shrink-0 rounded-md bg-[#1E7167]/5 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-[#1E7167]'>
                {material.resource_label}
              </span>
            ) : null}
          </div>

          {material.description ? (
            <p className='mt-0.5 line-clamp-1 text-[11px] text-gray-400'>
              {material.description}
            </p>
          ) : null}
        </div>
      </div>

      <div className='flex shrink-0 items-center gap-3 self-end sm:self-auto'>
        <div className='flex flex-col items-center gap-0.5'>
          <button
            type='button'
            aria-label={isHearted ? 'Remove from saved' : 'Save resource'}
            aria-pressed={isHearted}
            onClick={handleToggleHeart}
            disabled={isToggling}
            className={`rounded-full p-1.5 transition-all duration-300 disabled:cursor-default ${
              isHearted
                ? 'scale-110 bg-rose-50 text-rose-500'
                : 'text-gray-300 hover:bg-rose-50/30 hover:text-rose-400'
            } ${isToggling ? 'animate-pulse opacity-50' : ''}`}
          >
            <Heart
              size={18}
              fill={isHearted ? 'currentColor' : 'none'}
              aria-hidden
            />
          </button>
          <span
            className={`text-[10px] font-bold ${
              isHearted ? 'text-rose-500' : 'text-gray-500'
            }`}
          >
            {heartsCount}
          </span>
        </div>

        <button
          type='button'
          onClick={handleOpen}
          className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-[11px] font-bold shadow-sm transition-all active:scale-95 ${
            openUrl
              ? 'bg-[#1E7167] text-white hover:bg-[#175A52]'
              : 'cursor-not-allowed bg-gray-100 text-gray-400'
          }`}
        >
          <ExternalLink size={12} aria-hidden />
          {openUrl ? 'Open' : 'Coming soon'}
        </button>
      </div>
    </motion.div>
  )
}
