'use client'

import { useMemo, useState } from 'react'
import { useSelector } from 'react-redux'
import { Crown, ExternalLink, File, Heart, Lock } from 'lucide-react'
import { motion } from 'framer-motion'
import { toggleMaterialHeart } from '../action'
import {
  getMaterialFileUrl,
  getMaterialOpenUrl,
  isMaterialLocked
} from '../materialAccess'
import { useToast } from '@/hooks/use-toast'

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
  const fileUrl = getMaterialFileUrl(material)
  const locked = isMaterialLocked(material, { isLoggedIn: Boolean(user) })

  const [isHearted, setIsHearted] = useState(Boolean(material.is_hearted))
  const [heartsCount, setHeartsCount] = useState(material.hearts_count || 0)
  const [isToggling, setIsToggling] = useState(false)

  const handleToggleHeart = async (event) => {
    event.preventDefault()

    if (!user) {
      toast({
        title: 'Login Required',
        description: 'Please login to heart materials.'
      })
      return
    }
    if (!isStudent) {
      toast({
        title: 'Permission Denied',
        description: 'Only students can heart materials.'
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
        title: 'Error',
        description: error.message || 'Failed to toggle heart'
      })
    } finally {
      setIsToggling(false)
    }
  }

  const handleOpen = () => {
    if (locked || !fileUrl) {
      toast({
        variant: 'destructive',
        title: 'Members only',
        description: 'Become a verified member to open this material.'
      })
      return
    }
    const openUrl = getMaterialOpenUrl(material)
    if (openUrl) window.open(openUrl, '_blank', 'noopener,noreferrer')
  }

  return (
    <motion.div
      id={`material-${material.id}`}
      initial={{ opacity: 0, x: -8 }}
      animate={{ opacity: 1, x: 0 }}
      className='flex flex-col gap-3 rounded-xl border border-transparent p-3 transition-all hover:border-gray-100 hover:bg-gray-50/80 sm:flex-row sm:items-center sm:justify-between'
    >
      <div className='flex min-w-0 items-start gap-3'>
        <span className='flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600'>
          <File size={16} aria-hidden />
        </span>
        <div className='min-w-0'>
          <div className='flex flex-wrap items-center gap-2'>
            <h4 className='truncate text-sm font-bold text-gray-800'>
              {material.title}
            </h4>
            {material.is_premium ? (
              <span
                className={`inline-flex shrink-0 items-center gap-1 rounded-md border px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide ${
                  locked
                    ? 'border-amber-200 bg-amber-50 text-amber-700'
                    : 'border-violet-200 bg-violet-50 text-violet-700'
                }`}
              >
                <Crown size={10} aria-hidden />
                Premium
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

      <div className='flex shrink-0 items-center gap-4 self-end sm:self-auto'>
        <div className='flex flex-col items-center gap-0.5'>
          <button
            type='button'
            aria-label={isHearted ? 'Remove from favourites' : 'Add to favourites'}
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

        {locked ? (
          <a
            href='/membership'
            title='Become a member to unlock this material'
            className='flex items-center gap-1.5 rounded-lg bg-amber-500 px-3 py-1.5 text-[10px] font-bold text-white shadow-sm transition-all active:scale-95 hover:bg-amber-600'
          >
            <Lock size={12} aria-hidden />
            Members only
          </a>
        ) : fileUrl ? (
          <button
            type='button'
            onClick={handleOpen}
            className='flex items-center gap-1.5 rounded-lg bg-[#1E7167] px-3 py-1.5 text-[10px] font-bold text-white shadow-sm transition-all active:scale-95 hover:bg-[#175A52]'
          >
            <ExternalLink size={12} aria-hidden />
            Open
          </button>
        ) : null}
      </div>
    </motion.div>
  )
}
