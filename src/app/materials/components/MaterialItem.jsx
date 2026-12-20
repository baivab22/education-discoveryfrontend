'use client'
import React, { useState } from 'react'
import { FaDownload, FaFileAlt } from 'react-icons/fa'
import { Loader2 } from 'lucide-react'
import { getMaterialOpenUrl } from '../materialAccess'

const MaterialItem = ({ material }) => {
  const [downloading, setDownloading] = useState(false)
  const openUrl = getMaterialOpenUrl(material)

  const handleDownload = () => {
    if (!openUrl) return
    setDownloading(true)
    try {
      window.open(openUrl, '_blank', 'noopener,noreferrer')
    } finally {
      setTimeout(() => setDownloading(false), 2000)
    }
  }

  return (
    <div className='group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl'>
      {/* Preview */}
      <div className='relative h-44 overflow-hidden bg-gray-50'>
        {material?.image ? (
          <img
            src={material.image}
            alt={material.title}
            className='h-full w-full object-cover transition-transform duration-500 group-hover:scale-105'
            onError={(e) => {
              e.target.style.display = 'none'
            }}
          />
        ) : (
          <div className='flex h-full w-full items-center justify-center text-gray-200'>
            <FaFileAlt size={48} />
          </div>
        )}

        {material?.resource_label ? (
          <span className='absolute left-3 top-3 rounded-md bg-white/90 px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-[#1E7167] shadow-sm backdrop-blur'>
            {material.resource_label}
          </span>
        ) : null}
      </div>

      <div className='flex flex-1 flex-col p-5'>
        <h3
          className='mb-4 flex-1 line-clamp-2 text-base font-bold text-gray-900'
          title={material.title}
        >
          {material.title}
        </h3>

        <div className='flex items-center gap-3 border-t border-gray-50 pt-4'>
          <button
            type='button'
            onClick={handleDownload}
            disabled={downloading || !openUrl}
            className='flex flex-1 items-center justify-center gap-2 rounded-md bg-[#1E7167] px-4 py-2.5 text-sm font-semibold text-white transition-all active:scale-95 hover:bg-[#175A52] disabled:cursor-not-allowed disabled:bg-gray-200 disabled:text-gray-400'
          >
            {downloading ? (
              <Loader2 size={14} className='animate-spin' />
            ) : (
              <FaDownload size={14} />
            )}
            <span>
              {downloading
                ? 'Opening...'
                : openUrl
                  ? 'Open file'
                  : 'Coming soon'}
            </span>
          </button>
        </div>
      </div>
    </div>
  )
}

export default MaterialItem
