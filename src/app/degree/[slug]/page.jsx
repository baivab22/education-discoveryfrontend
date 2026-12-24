import { getDegreeBySlug } from '../actions'
import DegreeContent from './Content'
import { stripHtml } from '@/lib/string.utils'
import { slugify } from '@/lib/slugify'
import { notFound } from 'next/navigation'
import Footer from '../../../components/Frontpage/Footer'
import Header from '../../../components/Frontpage/Header'
import Navbar from '../../../components/Frontpage/Navbar'

export async function generateMetadata({ params }) {
  const { slug } = await params
  try {
    const decodedSlug = decodeURIComponent(slug)
    const finalSlug = slugify(decodedSlug)
    const degree = await getDegreeBySlug(finalSlug)

    if (!degree) return { title: 'Degree' }

    const title = degree.title
    const description = (
      stripHtml(degree.description || degree.content || '').trim() ||
      `${title} degree in Nepal: review the program overview, eligibility information and colleges offering this course.`
    ).substring(0, 160)
    const ogImage = degree.cover_image || degree.featured_image

    return {
      title: `${title}`,
      description: description,
      alternates: { canonical: `/degree/${slug}` },
      openGraph: {
        title: title,
        description: description,
        url: `https://www.collegepaila.com/degree/${slug}`,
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
    return { title: 'Degree' }
  }
}

export default async function DegreePage({ params }) {
  const { slug } = await params
  let degree = null
  let error = null
  try {
    const decodedSlug = decodeURIComponent(slug)
    const finalSlug = slugify(decodedSlug)
    degree = await getDegreeBySlug(finalSlug)
  } catch (err) {
    console.error('Error fetching degree:', err)
    error = err.message
  }

  if (!degree && !error) {
    notFound()
  }

  return (
    <div>
      <DegreeContent degree={degree} error={error} slug={slug} />
    </div>
  )
}
