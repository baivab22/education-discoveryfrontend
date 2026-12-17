import { MapPin } from 'lucide-react'

const MapSection = ({ university, className }) => {
  const mapValue = university?.map
  if (!mapValue) return null

  const getMapUrl = (value) => {
    if (typeof value !== 'string') return null
    if (value.includes('<iframe')) {
      const match = value.match(/src="([^"]+)"/)
      return match ? match[1] : null
    }
    return value
  }

  const mapUrl = getMapUrl(mapValue)

  return (
    <div className={className}>
      <div className='overflow-hidden border border-line bg-card p-2'>
        <div className='relative aspect-square w-full overflow-hidden border border-line bg-sand'>
          {mapUrl ? (
            <iframe
              src={mapUrl}
              className='absolute inset-0 h-full w-full border-0'
              allowFullScreen=''
              loading='lazy'
              title='University location'
            />
          ) : (
            <div className='absolute inset-0 flex flex-col items-center justify-center gap-2 text-muted-foreground'>
              <MapPin className='h-6 w-6 text-brand' aria-hidden />
              <p className='text-xs font-semibold uppercase tracking-[0.12em]'>
                Map view
              </p>
            </div>
          )}
        </div>
        <div className='p-4 pt-3'>
          <p className='flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-ink'>
            <span className='h-1.5 w-1.5 rounded-full bg-brand' />
            Campus location
          </p>
          <p className='mt-1 text-sm leading-6 text-muted-foreground'>
            {[university?.street, university?.city].filter(Boolean).join(', ')}
          </p>
        </div>
      </div>
    </div>
  )
}

export default MapSection
