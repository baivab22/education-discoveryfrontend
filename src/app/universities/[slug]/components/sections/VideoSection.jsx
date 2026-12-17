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

const VideoSection = ({ university }) => {
  const videos = normalizeVideos(university?.videos)

  if (videos.length === 0) return null

  return (
    <section className='border border-line bg-card p-5 sm:p-7'>
      <p className='eyebrow'>Campus life</p>
      <h2 className='mt-2 font-display text-xl font-semibold tracking-[-0.025em] text-ink sm:text-2xl'>
        Videos
      </h2>

      <div className='mt-5 grid gap-3 md:grid-cols-2'>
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
    </section>
  )
}

export default VideoSection
