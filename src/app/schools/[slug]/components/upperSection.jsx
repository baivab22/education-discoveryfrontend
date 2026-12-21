'use client'

import Link from 'next/link'
import {
  Building2,
  Download,
  Globe2,
  GraduationCap,
  MapPin,
  Phone
} from 'lucide-react'
import { DetailHero } from '@/ui/organisms/detail'

const ImageSection = ({ college }) => {
  const address = college?.collegeAddress || {}
  const contacts = college?.collegeContacts || []
  const affiliations = Array.isArray(college?.universities)
    ? college.universities
        .map((item) => item.fullname || item.name)
        .filter(Boolean)
        .join(', ')
    : ''
  const location = [address.street, address.city, address.country]
    .filter(Boolean)
    .join(', ')
  const website = college?.website_url || ''

  const facts = [
    affiliations && {
      label: 'Board / affiliation',
      value: affiliations,
      icon: GraduationCap
    },
    contacts[0]?.contact_number && {
      label: 'Contact',
      value: contacts[0].contact_number,
      href: `tel:${contacts[0].contact_number}`,
      icon: Phone
    },
    website && {
      label: 'Official website',
      value: website.replace(/^https?:\/\/(www\.)?/i, ''),
      href: /^https?:\/\//i.test(website) ? website : `https://${website}`,
      external: true,
      icon: Globe2
    },
    location && {
      label: 'Campus location',
      value: location,
      icon: MapPin
    }
  ].filter(Boolean)

  return (
    <DetailHero
      backHref='/schools'
      backLabel='All schools'
      eyebrow='School profile'
      image={college?.featured_img || '/images/degreeHero.webp'}
      imageAlt={`${college?.name || 'School'} campus`}
      logo={college?.college_logo || '/images/collegepaila-mark.png'}
      name={college?.name}
      verified={college?.is_verified}
      subtitle={location}
      facts={facts}
      actions={
        college?.college_broucher ? (
          <a
            href={college.college_broucher}
            target='_blank'
            rel='noopener noreferrer'
            className='btn btn-outline min-h-11 flex-1 px-4 sm:flex-none'
          >
            <Download className='h-4 w-4' aria-hidden />
            Brochure
          </a>
        ) : null
      }
    />
  )
}

export default ImageSection
