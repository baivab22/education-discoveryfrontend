'use client'

import React from 'react'
import Image from 'next/image'
import { Share, Calendar, MapPin, ArrowUpRight } from 'lucide-react'
import { useToast } from '@/hooks/use-toast'

const EventCard = ({ event }) => {
  const { toast } = useToast()

  let month = ''
  let day = ''
  let year = ''
  let location = ''

  let hostData = {}
  try {
    if (event.event_host) {
      if (typeof event.event_host === 'string') {
        // Handle double-stringified JSON from production API
        const firstPass = JSON.parse(event.event_host)
        hostData =
          typeof firstPass === 'string' ? JSON.parse(firstPass) : firstPass
      } else {
        hostData = event.event_host
      }
    }

    const { start_date, venue, location: loc } = hostData
    location = loc || venue || ''

    if (start_date) {
      const dateObj = new Date(start_date)
      if (!isNaN(dateObj.getTime())) {
        month = dateObj.toLocaleString('en-US', { month: 'short' })
        day = dateObj.getDate()
        year = dateObj.getFullYear()
      }
    }
  } catch (error) {
    console.error('Error parsing event data:', error)
  }

  const collegeName = event.college?.name || event.institution_name || ''
  const image = event?.image || '/images/events.webp'
  const title = event.title || 'Upcoming Event'
  const slug = event.slug || ''

  const handleShareClick = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (typeof window === 'undefined' || !slug) return

    const eventUrl = `${window.location.origin}/events/${slug}`
    navigator.clipboard.writeText(eventUrl).then(() => {
      toast({
        title: 'Link copied',
        description: 'Event URL copied to clipboard.'
      })
    })
  }

  return (
    <article className='group relative flex h-full flex-col overflow-hidden rounded-xl border border-line bg-card shadow-card transition-all duration-200 hover:-translate-y-1 hover:border-brand/30 hover:shadow-lift'>
      {/* Top Section: Image */}
      <div className='relative h-[200px] overflow-hidden bg-sand'>
        <Image
          src={image}
          alt={title}
          fill
          sizes='(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw'
          className='object-cover transition-transform duration-700 ease-soft group-hover:scale-[1.05]'
        />
        <div className='absolute inset-0 bg-gradient-to-t from-ink/55 via-ink/5 to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-50' />

        {/* College/Institution Tag */}
        {collegeName && (
          <div className='absolute left-3 top-3 z-10'>
            <span className='rounded-full bg-paper/95 px-3 py-1 text-xs font-semibold text-brand shadow-sm backdrop-blur-sm'>
              {collegeName}
            </span>
          </div>
        )}

        {/* Floating Date Badge */}
        {day && (
          <div className='absolute bottom-3 right-3 z-10 flex h-14 w-12 flex-col items-center justify-center border border-line bg-paper transition-transform duration-300 group-hover:-translate-y-1'>
            <span className='mb-1 text-[9px] font-semibold uppercase leading-none tracking-[0.1em] text-brand'>
              {month}
            </span>
            <span className='font-serif text-lg leading-none text-ink'>
              {day}
            </span>
          </div>
        )}
      </div>

      {/* Info Section */}
      <div className='flex flex-1 flex-col gap-3 p-5'>
        <div className='flex items-center gap-2 text-[9.5px] font-semibold uppercase tracking-[0.14em] text-muted-foreground'>
          <Calendar className='h-3 w-3 text-brand' aria-hidden />
          <span>
            {month} {day}, {year}
          </span>
        </div>

        <h3 className='line-clamp-2 font-serif text-[19px] leading-[1.25] tracking-[-0.01em] text-ink transition-colors group-hover:text-brand'>
          {title}
        </h3>

        {location && (
          <div className='flex items-center gap-1.5 text-[11.5px] text-muted-foreground'>
            <MapPin
              className='h-3.5 w-3.5 shrink-0 text-brand/70'
              aria-hidden
            />
            <span className='truncate'>{location}</span>
          </div>
        )}

        <div
          className='mt-1 line-clamp-2 text-[12.5px] leading-relaxed text-muted-foreground'
          dangerouslySetInnerHTML={{
            __html: event.description || ''
          }}
        />

        {/* Footer Actions */}
        <div className='mt-auto flex items-center justify-between border-t border-line pt-4'>
          <button
            type='button'
            onClick={handleShareClick}
            className='flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground transition-colors hover:text-brand'
          >
            <Share className='h-3.5 w-3.5' aria-hidden />
            <span>Share</span>
          </button>

          <div className='flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-ink/70 transition-colors group-hover:text-brand'>
            <span>Details</span>
            <ArrowUpRight
              className='h-3 w-3 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5'
              aria-hidden
            />
          </div>
        </div>
      </div>
    </article>
  )
}

export default EventCard
