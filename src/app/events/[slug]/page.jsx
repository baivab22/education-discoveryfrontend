import services from '@/app/apiService'
import EventContent from './Content'
import { stripHtml } from '@/lib/string.utils'
import { serializeStructuredData } from '@/lib/structuredData'
import { notFound } from 'next/navigation'

function getEventHost(eventHost) {
  let value = eventHost

  for (let attempt = 0; attempt < 2 && typeof value === 'string'; attempt += 1) {
    try {
      value = JSON.parse(value)
    } catch {
      return {}
    }
  }

  return value && typeof value === 'object' && !Array.isArray(value)
    ? value
    : {}
}

function getValidDate(value) {
  if (typeof value !== 'string' || Number.isNaN(Date.parse(value))) {
    return undefined
  }

  return new Date(value).toISOString()
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  try {
    const data = await services.event.getBySlug(slug)
    const event = data.item

    if (!event) return { title: 'Event' }

    const title = event.title
    const description = (
      stripHtml(event.description || '').trim() ||
      `${title}: review event dates, venue and participation information for this education event in Nepal.`
    ).substring(0, 160)
    const ogImage = event.image

    return {
      title: `${title}`,
      description: description,
      alternates: { canonical: `/events/${slug}` },
      openGraph: {
        title: title,
        description: description,
        url: `https://www.collegepaila.com/events/${slug}`,
        images: ogImage ? [{ url: ogImage }] : [],
        type: 'article',
        siteName: 'CollegePaila'
      },
      twitter: {
        card: 'summary_large_image',
        title: title,
        description: description,
        images: ogImage ? [ogImage] : []
      }
    }
  } catch (error) {
    return { title: 'Event' }
  }
}

export default async function EventPage({ params }) {
  const { slug } = await params
  let event = null
  let relatedEvents = []
  try {
    const [eventData, allEventsData] = await Promise.all([
      services.event.getBySlug(slug),
      services.event.getAll()
    ])
    event = eventData.item
    relatedEvents = allEventsData.items || []
  } catch (error) {
    console.error('Error fetching event:', error)
  }

  if (!event) {
    notFound()
  }

  const host = getEventHost(event.event_host)
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: event.title,
    description:
      stripHtml(event.description || event.content || '').trim() || undefined,
    url: `https://www.collegepaila.com/events/${slug}`,
    image: event.image ? [event.image] : undefined,
    startDate: getValidDate(host.start_date),
    endDate: getValidDate(host.end_date),
    location: host.location
      ? { '@type': 'Place', name: host.location }
      : undefined,
    organizer: host.event_organizer
      ? { '@type': 'Organization', name: host.event_organizer }
      : undefined
  }

  return (
    <>
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{
          __html: serializeStructuredData(structuredData)
        }}
      />
      <EventContent event={event} relatedEvents={relatedEvents} />
    </>
  )
}
