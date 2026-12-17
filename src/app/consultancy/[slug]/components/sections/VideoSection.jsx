'use client'

import { Video } from 'lucide-react'

const VideoSection = ({ consultancy }) => {
  const videoUrl = consultancy?.video_url || ''

  if (!videoUrl) return null

  const getEmbedUrl = () => {
    if (videoUrl.includes('youtube.com/watch?v=')) {
      const videoId = videoUrl.split('v=')[1]?.split('&')[0]
      return `https://www.youtube.com/embed/${videoId}`
    }
    if (videoUrl.includes('youtu.be/')) {
      const videoId = videoUrl.split('youtu.be/')[1]?.split('?')[0]
      return `https://www.youtube.com/embed/${videoId}`
    }
    if (videoUrl.includes('youtube.com/embed/')) return videoUrl
    return videoUrl
  }

  return (
    <section className='border border-line bg-card p-5 sm:p-7'>
      <p className='eyebrow'>Watch</p>
      <h2 className='mt-2 flex items-center gap-2 font-display text-xl font-semibold tracking-[-0.025em] text-ink sm:text-2xl'>
        <Video className='h-5 w-5 text-brand' aria-hidden />
        Consultancy video
      </h2>
      <div className='mt-5 overflow-hidden border border-line bg-sand'>
        <div className='relative w-full pt-[56.25%]'>
          <iframe
            src={getEmbedUrl()}
            title='Consultancy video'
            allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture'
            allowFullScreen
            className='absolute left-0 top-0 h-full w-full'
          />
        </div>
      </div>
    </section>
  )
}

export default VideoSection
