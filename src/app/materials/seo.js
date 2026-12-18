export const SITE_URL = 'https://kuncollege.com'

const OG_IMAGE = '/images/og-collegekhoj.png'

const labelOf = (item) => item?.title || item?.label || ''

export const materialPath = (breadcrumb = []) => {
  const segments = breadcrumb
    .slice(1)
    .map((item) => item.slug)
    .filter(Boolean)

  return segments.length ? `/materials/${segments.join('/')}` : '/materials'
}

export const describeMaterials = (labels, suffix = '') => {
  const context = labels.filter(Boolean).join(' — ')
  const base = context
    ? `${context} study materials, notes and syllabus on CollegeKhoj.`
    : 'Browse study materials, notes and syllabuses by level, course and semester or year on CollegeKhoj.'

  return `${base}${suffix ? ` ${suffix}` : ''}`.slice(0, 180)
}

export function buildMaterialMetadata({ title, description, path }) {
  const canonical = path || '/materials'
  const url = `${SITE_URL}${canonical}`

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url,
      type: 'website',
      siteName: 'CollegeKhoj',
      images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: title }]
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description
    },
    robots: { index: true, follow: true }
  }
}

export function breadcrumbJsonLd(breadcrumb = []) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumb.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: labelOf(item),
      item: `${SITE_URL}${materialPath(breadcrumb.slice(0, index + 1))}`
    }))
  }
}

export function itemListJsonLd({ name, items = [], breadcrumb = [] }) {
  const prefix = materialPath(breadcrumb)

  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name,
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: labelOf(item),
      url: `${SITE_URL}${prefix}/${encodeURIComponent(item.slug)}`
    }))
  }
}

// Rich result markup for the actual resources listed on a page. File URLs are
// deliberately omitted: premium files stay behind the server-side access gate.
export function learningResourcesJsonLd(materials = [], breadcrumb = []) {
  if (!materials.length) return null

  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Study resources',
    numberOfItems: materials.length,
    itemListElement: materials.map((material, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'LearningResource',
        name: material.title,
        description: material.description || undefined,
        url: `${SITE_URL}${materialPath(breadcrumb)}#material-${material.id}`,
        learningResourceType: material.resource_label || 'Study notes',
        educationalLevel: material.period || undefined,
        isAccessibleForFree: material.is_premium ? false : true
      }
    }))
  }
}

export function structuredDataScript(data) {
  if (!data) return null
  return {
    __html: JSON.stringify(data).replace(/</g, '\\u003c')
  }
}
