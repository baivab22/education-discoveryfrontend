'use client'

import { Globe2 } from 'lucide-react'
import { DetailChip } from '@/ui/organisms/detail'

const parseJsonField = (field) => {
  if (!field) return null
  if (typeof field === 'string') {
    try {
      return JSON.parse(field)
    } catch (error) {
      console.error('Unable to parse consultancy destinations:', error)
      return field
    }
  }
  return field
}

const DestinationsSection = ({ consultancy }) => {
  const destinations = parseJsonField(consultancy?.destination) || []

  if (destinations.length === 0) return null

  return (
    <section className='border border-line bg-card p-5 sm:p-7'>
      <p className='eyebrow'>Where we guide you</p>
      <h2 className='mt-2 flex items-center gap-2 font-display text-xl font-semibold tracking-[-0.025em] text-ink sm:text-2xl'>
        <Globe2 className='h-5 w-5 text-brand' aria-hidden />
        Destinations
      </h2>
      <div className='mt-5 flex flex-wrap gap-2'>
        {destinations.map((item, index) => (
          <DetailChip key={index} tone='brand'>
            {typeof item === 'object' && item?.country
              ? item.country
              : String(item)}
          </DetailChip>
        ))}
      </div>
    </section>
  )
}

export default DestinationsSection
