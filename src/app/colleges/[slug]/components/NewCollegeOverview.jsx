'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { MapPin } from 'lucide-react'
import OverviewSection from './sections/OverviewSection'
import ProgramSection from './sections/ProgramSection'
import MemberSection from './sections/MemberSection'
import GoogleMap from './GoogleMap'
import GallerySection from './sections/GallerySection'
import FacilitySection from './sections/FacilitySection'
import FaqSection from './sections/FaqSection'

const CollegeOverview = ({ college }) => {
  const overviewRef = useRef(null)
  const programsRef = useRef(null)
  const membersRef = useRef(null)
  const galleryRef = useRef(null)
  const facilityRef = useRef(null)
  const faqsRef = useRef(null)
  const [activeSection, setActiveSection] = useState('')

  const validMembers = useMemo(
    () =>
      (college.collegeMembers || []).filter(
        (member) =>
          member.name?.trim() ||
          member.role?.trim() ||
          member.contact_number?.trim() ||
          member.description?.trim()
      ),
    [college.collegeMembers]
  )

  const sections = useMemo(
    () =>
      [
        {
          name: 'Overview',
          visible: !!(college?.description || college?.content),
          ref: overviewRef,
          component: <OverviewSection college={college} />
        },
        {
          name: 'Programs',
          visible: college?.collegePrograms?.length > 0,
          ref: programsRef,
          component: <ProgramSection college={college} />
        },
        {
          name: 'Facilities',
          visible: college?.facilities?.length > 0,
          ref: facilityRef,
          component: <FacilitySection college={college} />
        },
        {
          name: 'People',
          visible: validMembers.length > 0,
          ref: membersRef,
          component: <MemberSection validMembers={validMembers} />
        },
        {
          name: 'Gallery',
          visible: college?.collegeGallery?.length > 0,
          ref: galleryRef,
          component: <GallerySection college={college} />
        },
        {
          name: 'FAQs',
          visible: college?.faqs?.length > 0,
          ref: faqsRef,
          component: <FaqSection faqs={college.faqs || []} />
        }
      ].filter((section) => section.visible),
    [college, validMembers]
  )

  useEffect(() => {
    const updateActiveSection = () => {
      const marker = window.scrollY + 190
      let active = ''

      sections.forEach((section) => {
        const element = section.ref.current
        if (!element) return
        const top = element.getBoundingClientRect().top + window.scrollY
        if (marker >= top) active = section.name
      })

      setActiveSection((current) => (current === active ? current : active))
    }

    window.addEventListener('scroll', updateActiveSection, { passive: true })
    updateActiveSection()
    return () => window.removeEventListener('scroll', updateActiveSection)
  }, [sections])

  const goToSection = (section) => {
    const element = section.ref.current
    if (!element) return
    setActiveSection(section.name)
    const top = element.getBoundingClientRect().top + window.scrollY - 156
    window.scrollTo({ top, behavior: 'smooth' })
  }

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

  return (
    <section className='u-container grid w-full grid-cols-1 items-start gap-6 pb-16 pt-5 md:grid-cols-[168px_minmax(0,1fr)] md:gap-8 lg:grid-cols-[190px_minmax(0,1fr)] lg:gap-10 xl:grid-cols-[180px_minmax(0,1fr)_270px]'>
      {sections.length > 0 && (
        <aside className='sticky top-[132px] z-30 -mx-5 border-y border-line bg-paper/95 px-5 py-2 backdrop-blur md:mx-0 md:border-0 md:bg-transparent md:px-0 md:py-0'>
          <p className='mb-3 hidden text-[11px] font-semibold uppercase tracking-[0.13em] text-muted-foreground md:block'>
            On this page
          </p>
          <nav aria-label='College profile sections'>
            <ul className='flex gap-2 overflow-x-auto no-scrollbar md:flex-col md:gap-1'>
              {sections.map((section) => (
                <li key={section.name} className='shrink-0'>
                  <button
                    type='button'
                    onClick={() => goToSection(section)}
                    aria-current={
                      activeSection === section.name ? 'location' : undefined
                    }
                    className={`min-h-10 whitespace-nowrap border px-3 text-sm font-medium transition-colors md:w-full md:border-transparent md:px-3 md:text-left ${
                      activeSection === section.name
                        ? 'border-brand bg-brand text-paper md:border-line md:bg-card md:text-brand'
                        : 'border-line bg-card text-muted-foreground hover:text-ink md:bg-transparent'
                    }`}
                  >
                    {section.name}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        </aside>
      )}

      <div className='min-w-0 space-y-5 md:space-y-6'>
        {sections.map((section) => (
          <motion.div
            key={section.name}
            id={section.name.toLowerCase()}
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

        {(hasMap || addressLine) && (
          <div className='space-y-4 xl:hidden'>
            {hasMap && (
              <div className='overflow-hidden border border-line bg-card'>
                <div className='border-b border-line px-5 py-4'>
                  <h2 className='text-sm font-semibold text-ink'>Campus map</h2>
                </div>
                <div className='h-56 bg-sand sm:h-72'>
                  <GoogleMap mapUrl={college.google_map_url} />
                </div>
              </div>
            )}
            {addressLine && <AddressCard address={addressLine} />}
          </div>
        )}
      </div>

      {(hasMap || addressLine) && (
        <aside className='sticky top-28 hidden space-y-4 xl:block'>
          {hasMap && (
            <div className='overflow-hidden border border-line bg-card'>
              <div className='border-b border-line px-4 py-3'>
                <h2 className='text-sm font-semibold text-ink'>Campus map</h2>
              </div>
              <div className='h-48 bg-sand'>
                <GoogleMap mapUrl={college.google_map_url} />
              </div>
            </div>
          )}
          {addressLine && <AddressCard address={addressLine} />}
        </aside>
      )}
    </section>
  )
}

const AddressCard = ({ address }) => (
  <div className='border border-line bg-card p-5'>
    <h2 className='flex items-center gap-2 text-sm font-semibold text-ink'>
      <MapPin className='h-4 w-4 text-brand' aria-hidden />
      Campus address
    </h2>
    <p className='mt-3 text-sm leading-6 text-muted-foreground'>{address}</p>
  </div>
)

export default CollegeOverview
