export function serializeStructuredData(data) {
  return JSON.stringify(data).replace(/</g, '\\u003c')
}

function cleanStructuredValue(value) {
  if (value === null || value === undefined) return undefined
  if (typeof value === 'string') {
    const trimmed = value.trim()
    return trimmed === '' ? undefined : trimmed
  }
  if (Array.isArray(value)) {
    const items = value
      .map((item) => cleanStructuredValue(item))
      .filter((item) => item !== undefined)
    return items.length > 0 ? items : undefined
  }
  if (typeof value === 'object') {
    const entries = Object.entries(value)
      .map(([key, val]) => [key, cleanStructuredValue(val)])
      .filter(([, val]) => val !== undefined)
    return entries.length > 0 ? Object.fromEntries(entries) : undefined
  }
  return value
}

export function buildUniversityStructuredData(university, canonicalUrl) {
  const websiteUrl = university?.contact?.website_url?.trim() || undefined
  const pageUrl = canonicalUrl || undefined

  const data = cleanStructuredValue({
    '@context': 'https://schema.org',
    '@type': 'CollegeOrUniversity',
    name: university?.fullname,
    description: university?.meta_description,
    url: websiteUrl || pageUrl,
    foundingDate:
      university?.date_of_establish != null && university?.date_of_establish !== ''
        ? String(university.date_of_establish)
        : undefined,
    telephone: university?.contact?.phone_number,
    email: university?.contact?.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: university?.street,
      addressLocality: university?.city,
      addressRegion: university?.state,
      postalCode: university?.postal_code,
      addressCountry: university?.country
    },
    logo: university?.logo,
    image: university?.featured_image
  })

  return data
}
