import EventCard from '@/ui/molecules/cards/EventCard'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { RelatedBand } from '@/ui/organisms/detail'

const Cardlist = ({ events }) => {
  if (!events || events.length === 0) return null

  return (
    <RelatedBand
      eyebrow='Keep exploring'
      title='Related Events'
      description='More workshops, fairs and sessions from across the community.'
      actions={
        <Link href='/events' className='btn btn-outline min-h-11'>
          View All Events
          <ArrowRight className='h-4 w-4' aria-hidden />
        </Link>
      }
    >
      <div className='grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4'>
        {events.slice(0, 4).map((event) => (
          <Link
            href={`/events/${event.slug}`}
            key={event.id}
            className='group block h-full'
          >
            <EventCard event={event} />
          </Link>
        ))}
      </div>
    </RelatedBand>
  )
}

export default Cardlist
