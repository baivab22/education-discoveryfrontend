'use client'
import Loading from '../../../ui/molecules/Loading'
import Cardlist from './components/Cardlist'
import Description from './components/Description'
import Hero from './components/Hero'
import ShareSection from '@/ui/organisms/common/ShareSection'
import EventDetails from './components/EventDetails'
import {
  DetailColumns,
  DetailContainer,
  DetailPage
} from '@/ui/organisms/detail'

const EventContent = ({ event, relatedEvents }) => {
  return (
    <DetailPage>
      {!event ? (
        <div className='flex min-h-[60vh] items-center justify-center'>
          <Loading />
        </div>
      ) : (
        <>
          <Hero event={event} />

          <DetailContainer className='pb-16 pt-2 md:pt-4'>
            <DetailColumns aside={<EventDetails event={event} />}>
              <Description event={event} />

              <div className='xl:hidden'>
                <EventDetails event={event} />
              </div>
            </DetailColumns>
          </DetailContainer>

          <Cardlist events={relatedEvents} />

          <ShareSection title={event?.title} type='event' />
        </>
      )}
    </DetailPage>
  )
}

export default EventContent
