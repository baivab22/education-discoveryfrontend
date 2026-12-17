'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { ChevronDown, MapPin, Mail, Phone } from 'lucide-react'

const FooterMobileAccordion = ({ sections, contactInfo, linkClass, headingClass }) => {
  const [openSections, setOpenSections] = useState({})

  const toggleSection = (index) => {
    setOpenSections((prev) => ({ ...prev, [index]: !prev[index] }))
  }

  return (
    <div className='space-y-0 border-t border-line md:hidden'>
      {Object.entries(sections).map(([key, section], index) => (
        <div key={key} className='border-b border-line'>
          <button
            type='button'
            onClick={() => toggleSection(index)}
            className='flex w-full items-center justify-between py-4 text-left'
            aria-expanded={openSections[index]}
          >
            <span className='text-[10px] font-semibold uppercase tracking-[0.16em] text-ink'>
              {section.header}
            </span>
            <ChevronDown
              className={`h-4 w-4 text-muted-foreground transition-transform ${
                openSections[index] ? 'rotate-180' : ''
              }`}
            />
          </button>
          {openSections[index] && (
            <ul className='space-y-3 pb-4'>
              {section.list.map((item, i) => (
                <li key={i}>
                  <Link
                    href={item.href || '#'}
                    className={linkClass}
                    onClick={() => setOpenSections({})}
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      ))}

      {/* Contact Us Accordion */}
      <div className='border-b border-line'>
        <button
          type='button'
          onClick={() => toggleSection('contact')}
          className='flex w-full items-center justify-between py-4 text-left'
          aria-expanded={openSections['contact']}
        >
          <span className='text-[10px] font-semibold uppercase tracking-[0.16em] text-ink'>
            Contact Us
          </span>
          <ChevronDown
            className={`h-4 w-4 text-muted-foreground transition-transform ${
              openSections['contact'] ? 'rotate-180' : ''
            }`}
          />
        </button>
        {openSections['contact'] && (
          <ul className='space-y-4 pb-4'>
            <li className='flex items-start gap-3'>
              <MapPin className='mt-0.5 h-4 w-4 shrink-0 text-brand' aria-hidden />
              <span className='text-[13px] text-ink/70'>
                {contactInfo.address || 'Putalisadak, Kathmandu'}
              </span>
            </li>
            <li className='flex items-center gap-3'>
              <Phone className='h-4 w-4 shrink-0 text-brand' aria-hidden />
              <a href={`tel:${contactInfo.phone || '+9779840747576'}`} className={linkClass}>
                {contactInfo.phone || '+977 9840747576'}
              </a>
            </li>
            <li className='flex items-center gap-3'>
              <Mail className='h-4 w-4 shrink-0 text-brand' aria-hidden />
              <a href={`mailto:${contactInfo.email || 'info@kuncollege.com'}`} className={linkClass}>
                {contactInfo.email || 'info@kuncollege.com'}
              </a>
            </li>
          </ul>
        )}
      </div>
    </div>
  )
}

export default FooterMobileAccordion
