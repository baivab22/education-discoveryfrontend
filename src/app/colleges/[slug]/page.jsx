import { getCollegeBySlug } from '../actions'
import { publicFetch } from '@/lib/publicFetch'
import CollegeContent from './Content'
import { stripHtml } from '@/lib/string.utils'
import { notFound } from 'next/navigation'
import CollegeJsonLd from '@/components/seo/CollegeJsonLd'

export async function generateMetadata({ params }) {
  const { slug } = await params
  try {
    const college = await getCollegeBySlug(slug)

    if (!college) return { title: 'College' }

    const title = college.name
    const city = college.collegeAddress?.city || college.address?.city || 'Nepal'
    const description = (college.meta_description || college.metaDescription)
      ? (college.meta_description || college.metaDescription)
      : (
          stripHtml(college.description || '').trim() ||
          `Explore programs, admissions and campus information for ${title} in ${city}.`
        ).substring(0, 160)
    const ogImage = college.featured_img
    const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://collegekhoj.com').replace(/\/$/, '')
    const canonicalUrl = `${siteUrl}/colleges/${slug}`

    return {
      title: `${title} | Courses, Fees & Admissions in ${city}`,
      description: description,
      alternates: { canonical: canonicalUrl },
      openGraph: {
        title: `${title} | Courses, Fees & Admissions in ${city}`,
        description: description,
        url: canonicalUrl,
        ...(ogImage ? { images: [{ url: ogImage }] } : {}),
        type: 'website',
        siteName: 'CollegePaila'
      },
      twitter: {
        card: 'summary_large_image',
        title: `${title} | Courses, Fees & Admissions in ${city}`,
        description: description,
        ...(ogImage ? { images: [ogImage] } : {})
      }
    }
  } catch (error) {
    return { title: 'College' }
  }
}

/** Safe slug for /college-rankings/[slug] return link (query param). */
function parseRankingDegreeSlug(qs) {
  const raw = qs?.degreeSlug
  const s =
    typeof raw === 'string'
      ? raw.trim()
      : Array.isArray(raw) && raw[0]
        ? String(raw[0]).trim()
        : ''
  if (!s || /[/\\?#]/.test(s)) return null
  try {
    return decodeURIComponent(s)
  } catch {
    return s
  }
}

export default async function CollegePage({ params, searchParams }) {
  const { slug } = await params
  const qs = await Promise.resolve(searchParams ?? {})
  const fromCollegeRankings = qs.from === 'top-colleges'
  const collegeRankingDegreeSlug =
    qs.from === 'college-ranking-detail' ? parseRankingDegreeSlug(qs) : null

  // Fetch the college and the related-colleges strip in parallel on the
  // server (cached), instead of triggering an uncached client fetch waterfall.
  const [collegeResult, relatedResult] = await Promise.allSettled([
    getCollegeBySlug(slug),
    publicFetch(`${process.env.baseUrl}/college?page=1&limit=24`, {
      revalidate: 1800
    })
  ])

  const college =
    collegeResult.status === 'fulfilled' ? collegeResult.value : null
  if (collegeResult.status === 'rejected') {
    console.error('Error fetching college:', collegeResult.reason)
  }

  if (!college) {
    notFound()
  }

  const relatedItems =
    relatedResult.status === 'fulfilled'
      ? relatedResult.value.items || []
      : []
  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://collegekhoj.com').replace(/\/$/, '')
  const canonicalUrl = `${siteUrl}/colleges/${college.slug}`

  return (
    <>
      <CollegeJsonLd college={college} canonicalUrl={canonicalUrl} />
      <CollegeContent
        college={college}
        relatedItems={relatedItems}
        fromCollegeRankings={fromCollegeRankings}
        collegeRankingDegreeSlug={collegeRankingDegreeSlug}
      />
    </>
  )
}
