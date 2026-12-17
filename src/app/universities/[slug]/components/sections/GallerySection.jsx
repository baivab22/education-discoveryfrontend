'use client'

import { useState } from 'react'
import ImageLightbox from '@/ui/molecules/image-lightbox'

const getEmbedUrl = (url) => {
  if (!url || typeof url !== 'string') return null
  if (url.includes('youtube.com/embed/')) return url

  let videoId = ''
  if (url.includes('youtube.com/watch?v=')) {
    videoId = url.split('v=')[1]?.split('&')[0]
  } else if (url.includes('youtu.be/')) {
    videoId = url.split('youtu.be/')[1]?.split('?')[0]
  }

  return videoId ? `https://www.youtube.com/embed/${videoId}` : null
}

const normalizeVideos = (rawVideos) => {
  if (Array.isArray(rawVideos)) {
    return rawVideos
      .map((item) =>
        typeof item === 'string' ? item : item?.url || item?.file_url
      )
      .filter(Boolean)
  }

  if (typeof rawVideos === 'string' && rawVideos.trim() !== '') {
    if (rawVideos.startsWith('[') && rawVideos.endsWith(']')) {
      try {
        const parsed = JSON.parse(rawVideos)
        if (Array.isArray(parsed)) {
          return parsed
            .map((item) =>
              typeof item === 'string' ? item : item?.url || item?.file_url
            )
            .filter(Boolean)
        }
      } catch (error) {
        console.error('Unable to parse university videos:', error)
      }
    }
    return [rawVideos]
  }

  return []
}

const GallerySection = ({ university }) => {
  const [selectedImage, setSelectedImage] = useState(null)
  const images = Array.isArray(university?.gallery) ? university.gallery : []
  const videos = normalizeVideos(university?.videos)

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
          <div className='mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4'>
            {images.map((image, index) => (
              <button
                key={index}
                type='button'
                aria-label={`View ${university?.fullname || 'university'} photo ${index + 1}`}
                onClick={() => setSelectedImage(image)}
                className='group relative aspect-[4/3] cursor-pointer overflow-hidden bg-sand'
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={image}
                  alt={`${university?.fullname || 'Campus'} ${index + 1}`}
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
            {videos.map((videoUrl, index) => {
              const embedUrl = getEmbedUrl(videoUrl)
              if (!embedUrl) return null
              return (
                <div
                  key={index}
                  className='overflow-hidden border border-line bg-sand'
                >
                  <div className='relative w-full pt-[56.25%]'>
                    <iframe
                      src={embedUrl}
                      title={`Video ${index + 1} for ${university?.fullname || 'University'}`}
                      allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture'
                      allowFullScreen
                      className='absolute top-0 left-0 h-full w-full'
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      <ImageLightbox
        isOpen={!!selectedImage}
        onClose={() => setSelectedImage(null)}
        imageUrl={selectedImage}
        altText={university?.fullname}
      />
    </section>
  )
}

export default GallerySection
