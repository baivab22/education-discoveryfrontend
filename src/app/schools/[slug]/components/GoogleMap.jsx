'use client'

import { MapPin } from 'lucide-react'

const SchoolGoogleMap = ({ mapUrl }) => {
  if (!mapUrl) return null

  const isIframe = mapUrl.trim().startsWith('<iframe')

  if (isIframe) {
    return (
      <div
        className='h-full w-full overflow-hidden [&>iframe]:h-full [&>iframe]:w-full [&>iframe]:border-0'
        dangerouslySetInnerHTML={{ __html: mapUrl }}
      />
    )
  }

  return (
    <div className='relative h-full w-full overflow-hidden bg-sand'>
      <iframe
        src={mapUrl}
        title='School location'
        className='h-full w-full border-0'
        allowFullScreen
        loading='lazy'
        referrerPolicy='no-referrer-when-downgrade'
      />
      <span className='pointer-events-none absolute bottom-3 left-3 inline-flex items-center gap-1.5 border border-line bg-card px-2.5 py-1 text-xs font-semibold text-ink'>
        <MapPin className='h-3.5 w-3.5 text-brand' aria-hidden />
        Campus map
      </span>
    </div>
  )
}

export default SchoolGoogleMap
