'use client'

import { useEffect, useState } from 'react'
import { X } from 'lucide-react'

const GallerySection = ({ college }) => {
  const [selectedImage, setSelectedImage] = useState(null)

  const images =
    college?.collegeGallery?.filter((item) => item.file_type === 'image') || []
  const videos =
    college?.collegeGallery?.filter((item) => item.file_type === 'video') || []

  useEffect(() => {
    if (!selectedImage) return undefined
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setSelectedImage(null)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [selectedImage])

  if (images.length === 0 && videos.length === 0) return null

  return (
    <section className='border border-line bg-card p-5 sm:p-7'>
      <p className='eyebrow'>Campus life</p>
      <h2 className='mt-2 font-display text-xl font-semibold tracking-[-0.025em] text-ink sm:text-2xl'>
        Gallery
      </h2>

      {images.length > 0 && (
        <div className='mt-5'>
          <p className='text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground'>
            Photos
          </p>
          <div className='mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 md:grid-cols-3'>
            {images.map((photo, index) => (
              <button
                key={index}
                type='button'
                aria-label={`View school photo ${index + 1}`}
                onClick={() => setSelectedImage(photo.file_url)}
                className='group relative aspect-[4/3] cursor-pointer overflow-hidden bg-sand'
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={photo.file_url || '/images/degreeHero.webp'}
                  alt={college?.name || 'School photo'}
                  loading='lazy'
                  className='h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]'
                />
                <span className='absolute inset-0 border border-transparent transition-colors group-hover:border-brand/40' />
              </button>
            ))}
          </div>
        </div>
      )}

      {videos.length > 0 && (
        <div className='mt-5'>
          <p className='text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground'>
            Videos
          </p>
          <div className='mt-3 grid gap-3 md:grid-cols-2'>
            {videos.map((item, index) => (
              <div
                key={index}
                className='overflow-hidden border border-line bg-sand'
              >
                <div className='relative w-full pt-[56.25%]'>
                  <iframe
                    src={item.file_url}
                    title={`Video ${index + 1}`}
                    allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture'
                    allowFullScreen
                    className='absolute left-0 top-0 h-full w-full'
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {selectedImage && (
        <div
          className='fixed inset-0 z-[100] flex items-center justify-center bg-ink/90 p-4 backdrop-blur-sm'
          onClick={() => setSelectedImage(null)}
        >
          <button
            type='button'
            onClick={() => setSelectedImage(null)}
            aria-label='Close gallery'
            className='absolute right-4 top-4 z-[110] inline-flex h-10 w-10 items-center justify-center border border-line bg-card text-ink transition-colors hover:text-brand'
          >
            <X className='h-5 w-5' aria-hidden />
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={selectedImage}
            alt='Full view'
            className='max-h-[90vh] max-w-[90vw] object-contain'
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      )}
    </section>
  )
}

export default GallerySection
