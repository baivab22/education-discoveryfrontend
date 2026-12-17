'use client'

import { useMemo, useRef } from 'react'
import { motion } from 'framer-motion'
import { MapPin } from 'lucide-react'
import OverviewSection from './sections/OverviewSection'
import CoursesSection from './sections/CoursesSection'
import DestinationsSection from './sections/DestinationsSection'
import VideoSection from './sections/VideoSection'
import GoogleMap from './GoogleMap'
import {
  DetailColumns,
  DetailSideCard,
  DetailSubNav
} from '@/ui/organisms/detail'

const parseJsonField = (field) => {
  if (!field) return null
  if (typeof field === 'string') {
    try {
      return JSON.parse(field)
    } catch (error) {
      console.error('Unable to parse consultancy field:', error)
      return field
    }
  }
  return field
}

const ConsultancyOverview = ({ consultancy }) => {
  const overviewRef = useRef(null)
  const coursesRef = useRef(null)
  const destinationsRef = useRef(null)
  const videoRef = useRef(null)

  const destinations = useMemo(
    () => parseJsonField(consultancy?.destination) || [],
    [consultancy?.destination]
  )
  const address = parseJsonField(consultancy?.address) || {}
  const addressLine = [
    address?.street,
    address?.city,
    address?.state,
    address?.zip
  ]
    .filter(Boolean)
    .join(', ')
  const hasMap = !!consultancy?.google_map_url

  const sections = useMemo(
    () =>
      [
        {
          name: 'Overview',
          id: 'overview',
          visible: !!consultancy?.description,
          ref: overviewRef,
          component: <OverviewSection consultancy={consultancy} />
        },
        {
          name: 'Courses',
          id: 'courses',
          visible: (consultancy?.consultancyCourses || []).length > 0,
          ref: coursesRef,
          component: <CoursesSection consultancy={consultancy} />
        },
        {
          name: 'Destinations',
          id: 'destinations',
          visible: destinations.length > 0,
          ref: destinationsRef,
          component: <DestinationsSection consultancy={consultancy} />
        },
        {
          name: 'Video',
          id: 'video',
          visible: !!consultancy?.video_url,
          ref: videoRef,
          component: <VideoSection consultancy={consultancy} />
        }
      ].filter((section) => section.visible),
    [consultancy, destinations]
  )

  const aside =
    hasMap || addressLine ? (
      <>
        {hasMap ? (
          <div className='overflow-hidden border border-line bg-card'>
            <div className='border-b border-line px-4 py-3'>
              <h2 className='text-sm font-semibold text-ink'>Location map</h2>
            </div>
            <div className='h-44 bg-sand'>
              <GoogleMap mapUrl={consultancy.google_map_url} />
            </div>
          </div>
        ) : null}
        {addressLine ? (
          <DetailSideCard title='Office address' eyebrow='Find us'>
            <p className='flex items-start gap-2 text-sm leading-6 text-muted-foreground'>
              <MapPin
                className='mt-0.5 h-4 w-4 shrink-0 text-brand'
                aria-hidden
              />
              {addressLine}
            </p>
          </DetailSideCard>
        ) : null}
      </>
    ) : null

  if (sections.length === 0 && !aside) return null

  return (
    <section className='u-container w-full pb-16 pt-2 md:pt-4'>
      <DetailSubNav
        items={sections.map((section) => ({
          id: section.id,
          label: section.name
        }))}
      />

      <DetailColumns aside={aside}>
        {sections.map((section) => (
          <motion.div
            key={section.id}
            id={section.id}
            ref={section.ref}
            className='scroll-mt-36'
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            {section.component}
          </motion.div>
        ))}

        {aside ? <div className='space-y-4 xl:hidden'>{aside}</div> : null}
      </DetailColumns>
    </section>
  )
}

export default ConsultancyOverview
