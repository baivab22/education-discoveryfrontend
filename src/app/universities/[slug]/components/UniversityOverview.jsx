'use client'

import { useMemo, useRef } from 'react'
import { motion } from 'framer-motion'
import { MapPin } from 'lucide-react'
import OverviewSection from './sections/OverviewSection'
import ProgramSection from './sections/ProgramSection'
import LevelSection from './sections/LevelSection'
import MemberSection from './sections/MemberSection'
import GallerySection from './sections/GallerySection'
import GoogleMap from './GoogleMap'
import {
  DetailColumns,
  DetailSideCard,
  DetailSubNav
} from '@/ui/organisms/detail'

const UniversityOverview = ({ university }) => {
  const overviewRef = useRef(null)
  const programsRef = useRef(null)
  const levelsRef = useRef(null)
  const membersRef = useRef(null)
  const galleryRef = useRef(null)

  const validMembers = useMemo(
    () =>
      (university?.members || []).filter(
        (member) =>
          member.name?.trim() ||
          member.role?.trim() ||
          member.phone?.trim() ||
          member.email?.trim()
      ),
    [university?.members]
  )

  const hasAddress = !!(
    university?.country ||
    university?.state ||
    university?.city ||
    university?.street ||
    university?.postal_code
  )
  const hasMap = !!university?.map
  const addressLine = [
    university?.street,
    university?.city,
    university?.state,
    university?.postal_code,
    university?.country
  ]
    .filter(Boolean)
    .join(', ')

  const sections = useMemo(
    () =>
      [
        {
          name: 'Overview',
          id: 'overview',
          visible: !!university?.description,
          ref: overviewRef,
          component: <OverviewSection university={university} />
        },
        {
          name: 'Programs',
          id: 'programs',
          visible: (university?.programs || []).length > 0,
          ref: programsRef,
          component: <ProgramSection university={university} />
        },
        {
          name: 'Levels',
          id: 'levels',
          visible: (university?.levels || []).length > 0,
          ref: levelsRef,
          component: <LevelSection university={university} />
        },
        {
          name: 'People',
          id: 'people',
          visible: validMembers.length > 0,
          ref: membersRef,
          component: <MemberSection university={university} />
        },
        {
          name: 'Gallery',
          id: 'gallery',
          visible:
            (university?.gallery || []).length > 0 ||
            (Array.isArray(university?.videos)
              ? university.videos.length > 0
              : !!university?.videos),
          ref: galleryRef,
          component: <GallerySection university={university} />
        }
      ].filter((section) => section.visible),
    [university, validMembers]
  )

  const aside =
    hasMap || hasAddress ? (
      <>
        {hasMap ? (
          <div className='overflow-hidden border border-line bg-card'>
            <div className='border-b border-line px-4 py-3'>
              <h2 className='text-sm font-semibold text-ink'>Campus map</h2>
            </div>
            <div className='h-48 bg-sand'>
              <GoogleMap mapUrl={university.map} />
            </div>
          </div>
        ) : null}
        {hasAddress ? (
          <DetailSideCard title='Campus address' eyebrow='Find us'>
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

export default UniversityOverview
