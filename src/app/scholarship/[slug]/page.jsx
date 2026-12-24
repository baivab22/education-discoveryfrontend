import { getScholarshipBySlug } from '../actions'
import ScholarshipContent from './Content'
import { stripHtml } from '@/lib/string.utils'
import { notFound } from 'next/navigation'

export async function generateMetadata({ params }) {
  const { slug } = await params
  try {
    const scholarship = await getScholarshipBySlug(slug)

    if (!scholarship) return { title: 'Scholarship' }

    const title = scholarship.name
    const description = (
      stripHtml(scholarship.description || '').trim() ||
      `${title} scholarship: review eligibility, award information, deadlines and application details for students in Nepal.`
    ).substring(0, 160)
    // Scholarship might not have a direct image in the same field as others
    const ogImage = scholarship.image || null

    return {
      title: `${title}`,
      description: description,
      alternates: { canonical: `/scholarship/${slug}` },
      openGraph: {
        title: title,
        description: description,
        url: `https://www.collegepaila.com/scholarship/${slug}`,
        images: ogImage ? [{ url: ogImage }] : [],
        type: 'website',
        siteName: 'CollegePaila'
      },
      twitter: {
        card: 'summary_large_image',
        title: title,
        description: description,
        images: ogImage ? [ogImage] : []
      }
    }
  } catch (error) {
    return { title: 'Scholarship' }
  }
}

export default async function ScholarshipPage({ params }) {
  const { slug } = await params
  let scholarship = null
  let error = null
  try {
    scholarship = await getScholarshipBySlug(slug)
  } catch (err) {
    console.error('Error fetching scholarship:', err)
    error = err.message
  }

  if (!scholarship && !error) {
    notFound()
  }

  return <ScholarshipContent scholarship={scholarship} error={error} />
}
