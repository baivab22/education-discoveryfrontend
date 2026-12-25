import { getUniversityBySlug } from '../actions'
import UniversityContent from './Content'
import { stripHtml } from '@/lib/string.utils'
import { notFound } from 'next/navigation'
import {
  buildUniversityStructuredData,
  serializeStructuredData
} from '@/lib/structuredData'

const SITE_URL = 'https://www.collegepaila.com'

const cleanText = (value) => {
  if (typeof value !== 'string') return ''
  const trimmed = value.trim()
  return trimmed || ''
}

const truncate = (value, max = 160) => {
  if (!value) return ''
  if (value.length <= max) return value
  return `${value.slice(0, max - 1).trimEnd()}…`
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  try {
    const universityData = await getUniversityBySlug(slug)

    if (!universityData) return { title: 'University' }

    const name = cleanText(universityData.fullname) || cleanText(universityData.name) || 'University'
    const title = `${name} | Programs, Fees & Admissions`
    const description = truncate(
      cleanText(universityData.meta_description) ||
        cleanText(stripHtml(universityData.description || '')) ||
        `Explore ${name} programs, fees, admissions, contact details, and campus information.`
    )
    const canonicalUrl = `${SITE_URL}/universities/${slug}`
    const ogImage = cleanText(universityData.featured_image) || cleanText(universityData.logo) || ''

    return {
      title,
      description,
      alternates: { canonical: canonicalUrl },
      openGraph: {
        title,
        description,
        url: canonicalUrl,
        ...(ogImage ? { images: [{ url: ogImage }] } : {}),
        type: 'website',
        siteName: 'CollegePaila'
      },
      twitter: {
        card: ogImage ? 'summary_large_image' : 'summary',
        title,
        description,
        ...(ogImage ? { images: [ogImage] } : {})
      }
    }
  } catch (error) {
    return { title: 'University' }
  }
}

export default async function UniversityPage({ params }) {
  const { slug } = await params
  let university = null
  try {
    university = await getUniversityBySlug(slug)
  } catch (error) {
    console.error('Error fetching university:', error)
  }

  if (!university) {
    notFound()
  }

  const canonicalUrl = `${SITE_URL}/universities/${slug}`
  const structuredData = buildUniversityStructuredData(university, canonicalUrl)

  return (
    <>
      {structuredData && (
        <script
          type='application/ld+json'
          dangerouslySetInnerHTML={{
            __html: serializeStructuredData(structuredData)
          }}
        />
      )}
      <UniversityContent university={university} />
    </>
  )
}
