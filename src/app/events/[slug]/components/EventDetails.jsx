import { CalendarDays, Clock, MapPin, Users } from 'lucide-react'
import GoogleMap from '@/app/colleges/[slug]/components/GoogleMap'
import { DetailSideCard } from '@/ui/organisms/detail'

const MetaItem = ({ icon: Icon, label, value }) => (
  <div className='flex items-start gap-3 border-b border-line py-3 last:border-0'>
    <div className='grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-line bg-sand text-brand'>
      {Icon ? <Icon className='h-4 w-4' aria-hidden /> : null}
    </div>
    <div className='min-w-0'>
      <p className='text-[11px] font-semibold uppercase tracking-[0.1em] text-muted-foreground'>
        {label}
      </p>
      <p className='mt-0.5 break-words text-sm font-medium leading-5 text-ink'>
        {value || 'N/A'}
      </p>
    </div>
  </div>
)

const formatTime = (time) => {
  if (!time) return 'N/A'
  try {
    return new Date(`1970-01-01T${time}:00`).toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: 'numeric',
      hour12: true
    })
  } catch (e) {
    return time
  }
}

const EventDetails = ({ event }) => {
  let hostData = {}
  try {
    if (event?.event_host) {
      if (typeof event.event_host === 'string') {
        const firstPass = JSON.parse(event.event_host)
        hostData =
          typeof firstPass === 'string' ? JSON.parse(firstPass) : firstPass
      } else {
        hostData = event.event_host
      }
    }
  } catch (error) {
    console.error('Error parsing event host data:', error)
  }

  return (
    <DetailSideCard title='Event Details' eyebrow='At a glance'>
      <div className='flex flex-col'>
        <MetaItem icon={Users} label='Host' value={hostData?.host} />
        {hostData?.event_organizer ? (
          <MetaItem
            icon={Users}
            label='Organizer'
            value={hostData.event_organizer}
          />
        ) : null}
        <MetaItem
          icon={CalendarDays}
          label='Run Time'
          value={`${hostData?.start_date || 'N/A'} - ${hostData?.end_date || 'N/A'}`}
        />
        <MetaItem
          icon={Clock}
          label='Time'
          value={formatTime(hostData?.time)}
        />
        {hostData?.location ? (
          <MetaItem icon={MapPin} label='Address' value={hostData.location} />
        ) : null}
      </div>

      {hostData?.map_url ? (
        <div className='mt-5 border-t border-line pt-5'>
          <p className='eyebrow mb-3'>Location</p>
          <div className='h-48 overflow-hidden rounded-xl border border-line bg-sand'>
            <GoogleMap mapUrl={hostData.map_url} />
          </div>
        </div>
      ) : null}
    </DetailSideCard>
  )
}

export default EventDetails
