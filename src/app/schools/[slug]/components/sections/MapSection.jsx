import { ExternalLink, MapPin } from 'lucide-react'

const MapSection = ({ college }) => {
  if (!college?.google_map_url) return null

  const isEmbed = college?.map_type !== 'google_map_url'
  const getMapUrl = (rawUrl) => {
    if (!rawUrl) return ''
    if (rawUrl.includes('<iframe')) {
      const match = rawUrl.match(/src="([^"]+)"/)
      return match ? match[1] : ''
    }
    return rawUrl
  }
  const mapUrl = getMapUrl(college.google_map_url)

  return (
    <section className='border border-line bg-card p-5 sm:p-7'>
      <p className='eyebrow'>Find us</p>
      <h2 className='mt-2 font-display text-xl font-semibold tracking-[-0.025em] text-ink sm:text-2xl'>
        Location on map
      </h2>

      <div className='mt-5 h-[400px] overflow-hidden border border-line bg-sand'>
        {isEmbed && mapUrl ? (
          <iframe
            src={mapUrl}
            title='School location'
            className='h-full w-full border-0'
            allowFullScreen=''
            loading='lazy'
            referrerPolicy='no-referrer-when-downgrade'
          />
        ) : !isEmbed && mapUrl ? (
          <div className='flex h-full flex-col items-center justify-center gap-4 p-6 text-center'>
            <MapPin className='h-8 w-8 text-brand' aria-hidden />
            <p className='text-sm font-semibold text-ink'>
              View the location on Google Maps
            </p>
            <a
              href={college.google_map_url}
              target='_blank'
              rel='noopener noreferrer'
              className='btn btn-primary min-h-11'
            >
              Open Google Maps
              <ExternalLink className='h-4 w-4' aria-hidden />
            </a>
          </div>
        ) : null}
      </div>
    </section>
  )
}

export default MapSection
