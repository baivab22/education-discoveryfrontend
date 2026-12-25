'use client'
import { MapPin } from 'lucide-react'

const GoogleMap = ({ mapUrl }) => {
  if (!mapUrl) return null

  const isIframe = mapUrl.trim().startsWith('<iframe')

  if (isIframe) {
    const srcMatch = mapUrl.match(/<iframe[^>]+src=["']([^"']+)["']/i)
    const src = srcMatch?.[1]
    if (!src) return null
    return (
      <iframe
        src={src}
        title='Google map'
        loading='lazy'
        referrerPolicy='no-referrer-when-downgrade'
        allowFullScreen
        className='h-full w-full border-0'
      />
    )
  }

  // Plain URL — show a "View on Map" hyperlink
  return (
    <a
      href={mapUrl}
      target='_blank'
      rel='noopener noreferrer'
      className='inline-flex items-center gap-2 px-4 py-2.5 bg-[#1E7167] hover:bg-[#175A52] text-white text-sm font-medium rounded-md transition-all shadow-sm active:scale-95'
    >
      <MapPin className='w-4 h-4' />
      Open in Google Maps
    </a>
  )
}

export default GoogleMap

