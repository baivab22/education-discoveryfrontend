'use client'

import { useMemo, useRef } from 'react'
import { motion } from 'framer-motion'
import { MapPin } from 'lucide-react'
import OverviewSection from './sections/OverviewSection'
import ProgramSection from './sections/ProgramSection'
import MemberSection from './sections/MemberSection'
import GoogleMap from './GoogleMap'
import GallerySection from './sections/GallerySection'
import FacilitySection from './sections/FacilitySection'
import FaqSection from './sections/FaqSection'
import {
  DetailColumns,
  DetailSideCard,
  DetailSubNav
} from '@/ui/organisms/detail'

const SchoolOverview = ({ college }) => {
  const overviewRef = useRef(null)
  const programsRef = useRef(null)
  const membersRef = useRef(null)
  const galleryRef = useRef(null)
  const facilityRef = useRef(null)
  const faqsRef = useRef(null)

  const validMembers = useMemo(
    () =>
      (college?.collegeMembers || []).filter(
        (member) =>
          member.name?.trim() ||
          member.role?.trim() ||
          member.contact_number?.trim() ||
          member.description?.trim()
      ),
    [college?.collegeMembers]
  )

  const sections = useMemo(
    () =>
      [
        {
          name: 'Overview',
          id: 'overview',
          visible: !!(college?.description || college?.content),
          ref: overviewRef,
          component: <OverviewSection college={college} />
        },
        {
          name: 'Programs',
          id: 'programs',
          visible:
            (college?.collegeCourses || []).length > 0 ||
            (college?.collegePrograms || []).length > 0 ||
            (college?.programs || []).length > 0,
          ref: programsRef,
          component: <ProgramSection college={college} />
        },
        {
          name: 'Facilities',
          id: 'facilities',
          visible: (college?.facilities || []).length > 0,
          ref: facilityRef,
          component: <FacilitySection college={college} />
        },
        {
          name: 'People',
          id: 'people',
          visible: validMembers.length > 0,
          ref: membersRef,
          component: <MemberSection validMembers={validMembers} />
        },
        {
          name: 'Gallery',
          id: 'gallery',
          visible: (college?.collegeGallery || []).length > 0,
          ref: galleryRef,
          component: <GallerySection college={college} />
        },
        {
          name: 'FAQs',
          id: 'faqs',
          visible: (college?.faqs || []).length > 0,
          ref: faqsRef,
          component: <FaqSection faqs={college.faqs || []} />
        }
      ].filter((section) => section.visible),
    [college, validMembers]
  )

  const address = college?.collegeAddress || {}
  const addressLine = [
    address.street,
    address.city,
    address.district,
    address.state,
    address.postal_code,
    address.country
  ]
    .filter(Boolean)
    .join(', ')
  const hasMap = !!college?.google_map_url

  const aside =
    hasMap || addressLine ? (
      <>
        {hasMap ? (
          <div className='overflow-hidden border border-line bg-card'>
            <div className='border-b border-line px-4 py-3'>
              <h2 className='text-sm font-semibold text-ink'>Campus map</h2>
            </div>
            <div className='h-48 bg-sand'>
              <GoogleMap mapUrl={college.google_map_url} />
            </div>
          </div>
        ) : null}
        {addressLine ? (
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

export default SchoolOverview
