import { getSchoolBySlug } from '../actions'
import SchoolContent from './Content'
import { stripHtml } from '@/lib/string.utils'
import { notFound } from 'next/navigation'

export async function generateMetadata({ params }) {
  const { slug } = await params
  try {
    const decodedSlug = decodeURIComponent(slug)
    const school = await getSchoolBySlug(decodedSlug)

    if (!school) return { title: 'School' }

    const title = school.name
    const description = (
      stripHtml(school.description || '').trim() ||
      `Review the school profile, location, available levels and admission information for ${title} in Nepal.`
    ).substring(0, 160)
    const ogImage = school.college_logo || school.college_image

    return {
      title: `${title}`,
      description: description,
      alternates: { canonical: `/schools/${slug}` },
      openGraph: {
        title: title,
        description: description,
        url: `https://www.collegepaila.com/schools/${slug}`,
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
    return { title: 'School' }
  }
}

export default async function SchoolPage({ params }) {
  const { slug } = await params
  let school = null
  try {
    const decodedSlug = decodeURIComponent(slug)
    school = await getSchoolBySlug(decodedSlug)
  } catch (error) {
    console.error('Error fetching school:', error)
  }

  if (!school) {
    notFound()
  }

  return <SchoolContent college={school} />
}
