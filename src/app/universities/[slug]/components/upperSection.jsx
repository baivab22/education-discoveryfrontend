'use client'

import { Calendar, Globe2, MapPin, Phone, ExternalLink } from 'lucide-react'
import { DetailHero } from '@/ui/organisms/detail'

const UpperSection = ({ university }) => {
  const location = [university?.city, university?.country]
    .filter(Boolean)
    .join(', ')
  const website = university?.contact?.website_url || ''

  const facts = [
    university?.date_of_establish && {
      label: 'Established',
      value: university.date_of_establish,
      icon: Calendar
    },
    university?.contact?.phone_number && {
      label: 'Contact',
      value: university.contact.phone_number,
      href: `tel:${university.contact.phone_number}`,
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
      label: 'Location',
      value: location,
      icon: MapPin
    }
  ].filter(Boolean)

  return (
    <DetailHero
      backHref='/universities'
      backLabel='All universities'
      eyebrow='University profile'
      image={university?.featured_image || '/images/degreeHero.webp'}
      imageAlt={`${university?.fullname || 'University'} campus`}
      logo={
        university?.logo ||
        `https://avatar.iran.liara.run/username?username=${encodeURIComponent(university?.fullname || 'University')}`
      }
      name={university?.fullname}
      subtitle={location}
      facts={facts}
      actions={
        website ? (
          <a
            href={
              /^https?:\/\//i.test(website) ? website : `https://${website}`
            }
            target='_blank'
            rel='noopener noreferrer'
            className='btn btn-primary min-h-11 px-4'
          >
            Visit website <ExternalLink className='h-4 w-4' aria-hidden />
          </a>
        ) : null
      }
    />
  )
}

export default UpperSection
