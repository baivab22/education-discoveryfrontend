'use client'

import { MapPin } from 'lucide-react'

const GoogleMap = ({ mapUrl }) => {
  if (!mapUrl) return null

  const isIframe = mapUrl.trim().startsWith('<iframe')

  if (isIframe) {
    return (
      <div
        className='h-[350px] w-full overflow-hidden rounded-xl [&>iframe]:h-full [&>iframe]:w-full [&>iframe]:border-0'
        dangerouslySetInnerHTML={{ __html: mapUrl }}
      />
    )
  }

  return (
    <a
      href={mapUrl}
      target='_blank'
      rel='noopener noreferrer'
      className='btn btn-outline min-h-11'
    >
      <MapPin className='h-4 w-4 text-brand' aria-hidden />
      View on map
    </a>
  )
}

export default GoogleMap
