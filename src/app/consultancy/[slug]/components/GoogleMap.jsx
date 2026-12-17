'use client'

const GoogleMap = ({ mapUrl }) => {
  if (!mapUrl) return null

  return (
    <div
      className='h-full w-full overflow-hidden [&>iframe]:h-full [&>iframe]:w-full [&>iframe]:border-0'
      dangerouslySetInnerHTML={{ __html: mapUrl }}
    />
  )
}

export default GoogleMap
