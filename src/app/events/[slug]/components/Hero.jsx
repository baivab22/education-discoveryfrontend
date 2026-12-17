import { CalendarDays } from 'lucide-react'
import { formatDate } from '@/utils/date.util'
import { DetailChip, DetailHero } from '@/ui/organisms/detail'

const Hero = ({ event }) => {
  const published = event?.createdAt ? formatDate(event.createdAt) : ''

  return (
    <DetailHero
      backHref='/events'
      backLabel='Back to Events'
      eyebrow='Event'
      image={event?.image || '/images/events.webp'}
      imageAlt={`${event?.title || 'Event'} cover`}
      name={event?.title || 'Event'}
      badges={
        published ? (
          <DetailChip tone='neutral'>
            <CalendarDays className='h-3.5 w-3.5' aria-hidden />
            {published}
          </DetailChip>
        ) : null
      }
    />
  )
}

export default Hero
