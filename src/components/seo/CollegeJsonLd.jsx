import { serializeStructuredData } from '@/lib/structuredData'

function clean(value) {
  if (value === null || value === undefined) return undefined
  if (typeof value === 'string') {
    const trimmed = value.trim()
    return trimmed === '' ? undefined : trimmed
  }
  if (Array.isArray(value)) {
    const items = value.filter((item) => item !== null && item !== undefined && item !== '')
    return items.length ? items : undefined
  }
  if (typeof value === 'object') {
    const entries = Object.entries(value)
      .map(([key, item]) => [key, clean(item)])
      .filter(([, item]) => item !== undefined)
    return entries.length ? Object.fromEntries(entries) : undefined
  }
  return value
}

export default function CollegeJsonLd({ college, canonicalUrl }) {
  if (!college) return null

  const address = college.collegeAddress || college.address || {}
  const contact =
    college.contact ||
    (Array.isArray(college.collegeContacts) ? college.collegeContacts[0] : null)

  const memberOf = (college.universities || [])
    .map((university) => clean({
      '@type': 'CollegeOrUniversity',
      name: university.fullname || university.name
    }))
    .filter(Boolean)

  const data = clean({
    '@context': 'https://schema.org',
    '@type': 'CollegeOrUniversity',
    name: college.name,
    description: college.meta_description || college.metaDescription || college.description,
    url: college.website_url,
    telephone: contact?.phoneNo || contact?.phone_number || contact?.contact_number,
    email: contact?.email,
    logo: college.college_logo,
    image: college.featured_img,
    address: {
      '@type': 'PostalAddress',
      streetAddress: address.street,
      addressLocality: address.city,
      addressRegion: address.district,
      postalCode: address.postal_code,
      addressCountry: 'Nepal'
    },
    sameAs: college.website_url ? [college.website_url] : undefined,
    memberOf: memberOf.length ? memberOf : undefined
  })

  return (
    <script
      type='application/ld+json'
      dangerouslySetInnerHTML={{ __html: serializeStructuredData(data) }}
    />
  )
}
