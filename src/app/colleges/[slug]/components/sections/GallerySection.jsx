import React, { useState, useEffect } from 'react'
import { X, PlayCircle } from 'lucide-react'

const GallerySection = ({ college }) => {
  const [selectedImage, setSelectedImage] = useState(null)

  const images =
    college?.collegeGallery?.filter((item) => {
      return item.file_type == 'image'
    }) || []

  const videos =
    college?.collegeGallery?.filter((item) => {
      return item.file_type == 'video'
    }) || []

  // Lock body scroll when lightbox is open
  useEffect(() => {
    if (selectedImage) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [selectedImage])

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedImage(null)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  if (images.length === 0 && videos.length === 0) {
    return null
  }

  return (
    <section className='border border-line bg-card p-5 sm:p-7'>
      <p className='eyebrow'>Campus life</p>
      <h2 className='mt-2 font-display text-xl font-semibold tracking-[-0.025em] text-ink sm:text-2xl'>
        Gallery
      </h2>

      {/* Images Grid */}
      {images.length > 0 && (
        <div className='mb-8'>
          <h3 className='mb-3 mt-5 text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground'>
            Photos
          </h3>
          <div className='grid grid-cols-2 gap-2 sm:grid-cols-3'>
            {images.map((photo, index) => (
              <button
                type='button'
                aria-label={`View college photo ${index + 1}`}
                className='group relative aspect-[4/3] cursor-pointer overflow-hidden bg-sand focus-visible:outline-brand'
                onClick={() => setSelectedImage(photo.file_url)}
                key={index}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  alt={college?.name || 'College Photo'}
                  src={
                    photo.file_url ||
                    'https://img.freepik.com/premium-vector/default-image-icon-vector-missing-picture-page-website-design-mobile-app-no-photo-available_87543-11093.jpg?w=996'
                  }
                  className='h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]'
                  loading='lazy'
                />
                <span className='absolute inset-0 border border-ink/0 transition-colors group-hover:border-ink/30' />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Videos Grid */}
      {videos.length > 0 && (
        <div>
          <h3 className='mb-3 mt-5 text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground'>
            Videos
          </h3>
          <div className='grid gap-3 md:grid-cols-2'>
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
                    className='absolute top-0 left-0 w-full h-full'
                  ></iframe>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Lightbox / Modal */}
      {selectedImage && (
        <div
          className='fixed inset-0 z-[100] bg-black/95 backdrop-blur-sm flex items-center justify-center p-4'
          onClick={() => setSelectedImage(null)}
        >
          <button
            onClick={() => setSelectedImage(null)}
            className='absolute top-4 right-4 text-white/70 hover:text-white bg-white/10 hover:bg-white/20 rounded-full p-2 transition-all z-[110]'
            aria-label='Close gallery'
          >
            <X size={24} />
          </button>

          <div
            className='relative max-w-[90vw] max-h-[90vh] flex items-center justify-center'
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedImage}
              alt='Full View'
              className='max-w-full max-h-[90vh] object-contain rounded-md shadow-2xl'
            />
          </div>
        </div>
      )}
    </section>
  )
}

export default GallerySection
