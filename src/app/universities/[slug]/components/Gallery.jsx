'use client'

import { useState } from 'react'
import ImageLightbox from '@/ui/molecules/image-lightbox'

const ImageGallery = ({ images, title = 'Campus Gallery', universityName }) => {
  const [selectedImage, setSelectedImage] = useState(null)

  if (!Array.isArray(images) || images.length === 0) return null

  return (
    <section className='border border-line bg-card p-5 sm:p-7'>
      <div className='flex flex-wrap items-end justify-between gap-4'>
        <div>
          <p className='eyebrow'>Campus life</p>
          <h2 className='mt-2 font-display text-xl font-semibold tracking-[-0.025em] text-ink sm:text-2xl'>
            {title}
          </h2>
        </div>
        <span className='border border-line bg-paper px-3 py-2 text-xs font-semibold text-muted-foreground'>
          {images.length} {images.length === 1 ? 'photo' : 'photos'}
        </span>
      </div>

      <div className='mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4'>
        {images.map((image, index) => (
          <button
            key={index}
            type='button'
            aria-label={`View ${universityName || 'gallery'} photo ${index + 1}`}
            onClick={() => setSelectedImage(image)}
            className='group relative aspect-[4/3] cursor-pointer overflow-hidden bg-sand'
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={image}
              alt={`${universityName || 'Gallery'} ${index + 1}`}
              loading='lazy'
              className='h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]'
            />
          </button>
        ))}
      </div>

      <ImageLightbox
        isOpen={!!selectedImage}
        onClose={() => setSelectedImage(null)}
        imageUrl={selectedImage}
        altText={universityName}
      />
    </section>
  )
}

export default ImageGallery
