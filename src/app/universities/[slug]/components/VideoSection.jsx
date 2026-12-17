const getEmbedUrl = (url) => {
  if (!url) return null
  if (url.includes('youtube.com/embed/')) return url

  let videoId = ''
  if (url.includes('youtube.com/watch?v=')) {
    videoId = url.split('v=')[1]?.split('&')[0]
  } else if (url.includes('youtu.be/')) {
    videoId = url.split('youtu.be/')[1]?.split('?')[0]
  }

  return videoId ? `https://www.youtube.com/embed/${videoId}` : null
}

const VideoSection = ({ university }) => {
  const videos = Array.isArray(university?.videos) ? university.videos : []

  if (videos.length === 0) return null

  return (
    <section className='border border-line bg-card p-5 sm:p-7'>
      <div className='flex flex-wrap items-end justify-between gap-4'>
        <div>
          <p className='eyebrow'>Campus life</p>
          <h2 className='mt-2 font-display text-xl font-semibold tracking-[-0.025em] text-ink sm:text-2xl'>
            Campus videos
          </h2>
        </div>
        {videos.length > 1 ? (
          <span className='border border-line bg-paper px-3 py-2 text-xs font-semibold text-muted-foreground'>
            {videos.length} videos
          </span>
        ) : null}
      </div>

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
                  title={`Video ${index + 1} of ${university?.fullname || 'university'}`}
                  allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture'
                  allowFullScreen
                  className='absolute left-0 top-0 h-full w-full'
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
