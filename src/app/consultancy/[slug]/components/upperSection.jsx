'use client'

import { Globe2, MapPin, MapPinned, Phone } from 'lucide-react'
import { DetailChip, DetailHero } from '@/ui/organisms/detail'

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

const ImageSection = ({ consultancy }) => {
  const address = parseJsonField(consultancy?.address) || {}
  const contacts = consultancy?.contact
    ? typeof consultancy.contact === 'string'
      ? (() => {
          try {
            return JSON.parse(consultancy.contact)
          } catch (error) {
            console.error('Unable to parse consultancy contact:', error)
            return []
          }
        })()
      : Array.isArray(consultancy.contact)
        ? consultancy.contact
        : []
    : []
  const destinations = parseJsonField(consultancy?.destination) || []

  const addressString = [
    address?.street,
    address?.city,
    address?.state,
    address?.zip
  ]
    .filter(Boolean)
    .join(', ')

  const website = consultancy?.website_url || ''

  const facts = [
    addressString && {
      label: 'Office address',
      value: addressString,
      icon: MapPin
    },
    contacts.filter(Boolean).length > 0 && {
      label: 'Contact',
      value: contacts.filter(Boolean).slice(0, 2).join(' · '),
      href: /^[\d+]/.test(String(contacts.find(Boolean)).trim())
        ? `tel:${contacts.find(Boolean)}`
        : undefined,
      icon: Phone
    },
    website && {
      label: 'Official website',
      value: website.replace(/^https?:\/\/(www\.)?/i, ''),
      href: /^https?:\/\//i.test(website) ? website : `https://${website}`,
      external: true,
      icon: Globe2
    },
    destinations.length > 0 && {
      label: 'Destinations',
      value: destinations
        .slice(0, 3)
        .map((item) =>
          typeof item === 'object' && item?.country
            ? item.country
            : String(item)
        )
        .join(', '),
      icon: MapPinned
    }
  ].filter(Boolean)

  return (
    <DetailHero
      backHref='/consultancy'
      backLabel='All consultancies'
      eyebrow='Consultancy profile'
      image={consultancy?.featured_image || '/images/degreeHero.webp'}
      imageAlt={`${consultancy?.title || 'Consultancy'} office`}
      logo={
        consultancy?.logo ||
        `https://avatar.iran.liara.run/username?username=${encodeURIComponent(consultancy?.title || 'Consultancy')}`
      }
      name={consultancy?.title || 'Consultancy'}
      verified={consultancy?.is_verified}
      subtitle={addressString}
      badges={
        destinations.length > 0 ? (
          <>
            {destinations.slice(0, 3).map((item, index) => (
              <DetailChip key={index} tone='brand'>
                {typeof item === 'object' && item?.country
                  ? item.country
                  : String(item)}
              </DetailChip>
            ))}
            {destinations.length > 3 ? (
              <DetailChip tone='neutral'>
                +{destinations.length - 3} more
              </DetailChip>
            ) : null}
          </>
        ) : null
      }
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
            Visit website <Globe2 className='h-4 w-4' aria-hidden />
          </a>
        ) : null
      }
    />
  )
}

export default ImageSection
