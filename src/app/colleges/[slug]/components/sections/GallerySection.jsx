'use client'

import { useState } from 'react'
import { DetailSection } from '@/ui/organisms/detail'
import ImageLightbox from '@/ui/molecules/image-lightbox'

const GallerySection = ({ college }) => {
  const [selectedImage, setSelectedImage] = useState(null)

  const images =
    college?.collegeGallery?.filter((item) => item.file_type == 'image') || []
  const videos =
    college?.collegeGallery?.filter((item) => item.file_type == 'video') || []

  if (images.length === 0 && videos.length === 0) return null

  return (
    <DetailSection eyebrow='Campus life' title='Gallery'>
      {images.length > 0 ? (
        <div className='mb-8'>
          <h3 className='mb-3 mt-1 text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground'>
            Photos
          </h3>
          <div className='grid grid-cols-2 gap-2 sm:grid-cols-3'>
            {images.map((photo, index) => (
              <button
                type='button'
                aria-label={`View college photo ${index + 1}`}
                className='group relative aspect-[4/3] cursor-pointer overflow-hidden rounded-xl bg-sand focus-visible:outline-brand'
                onClick={() => setSelectedImage(photo.file_url)}
                key={index}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  alt={college?.name || 'College photo'}
                  src={photo.file_url || '/images/cover-placeholder.svg'}
                  className='h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]'
                  loading='lazy'
                />
                <span className='absolute inset-0 rounded-xl border border-ink/0 transition-colors group-hover:border-brand/40' />
              </button>
            ))}
          </div>
        </div>
      ) : null}

      {videos.length > 0 ? (
        <div>
          <h3 className='mb-3 mt-1 text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground'>
            Videos
          </h3>
          <div className='grid gap-3 md:grid-cols-2'>
            {videos.map((item, index) => (
              <div
                key={index}
                className='overflow-hidden rounded-xl border border-line bg-sand'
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
      ) : null}

      <ImageLightbox
        isOpen={!!selectedImage}
        onClose={() => setSelectedImage(null)}
        imageUrl={selectedImage}
        altText={college?.name || 'College photo'}
      />
    </DetailSection>
  )
}

export default GallerySection
