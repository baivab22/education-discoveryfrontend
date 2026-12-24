import { getProgramBySlug } from '../actions'
import ProgramContent from './Content'
import { stripHtml } from '@/lib/string.utils'
import { slugify } from '@/lib/slugify'
import { notFound } from 'next/navigation'

export async function generateMetadata({ params }) {
  const { slug } = await params
  try {
    const decodedSlug = decodeURIComponent(slug)
    const finalSlug = slugify(decodedSlug)
    const program = await getProgramBySlug(finalSlug)

    if (!program) return { title: 'Program' }

    const title = program.title
    const description =
      stripHtml(program.curriculum || program.learning_outcomes || '').trim() ||
      `${title} program in Nepal: review its curriculum, learning outcomes and institutions offering the course.`
    const metaDescription = description.substring(0, 160)
    // Program level/degree info as backup
    const ogImage = null

    return {
      title: `${title}`,
      description: metaDescription,
      alternates: { canonical: `/programs/${finalSlug}` },
      openGraph: {
        title: title,
        description: metaDescription,
        url: `https://www.collegepaila.com/programs/${slug}`,
        images: ogImage ? [{ url: ogImage }] : [],
        type: 'website',
        siteName: 'CollegePaila'
      },
      twitter: {
        card: 'summary_large_image',
        title: title,
        description: metaDescription,

        images: ogImage ? [ogImage] : []
      }
    }
  } catch (error) {
    return { title: 'Program' }
  }
}

export default async function ProgramPage({ params }) {
  const { slug } = await params
  let program = null
  let error = null
  try {
    const decodedSlug = decodeURIComponent(slug)
    const finalSlug = slugify(decodedSlug)
    program = await getProgramBySlug(finalSlug)
  } catch (err) {
    console.error('Error fetching program:', err)
    error = err.message
  }

  if (!program && !error) {
    notFound()
  }

  return <ProgramContent program={program} error={error} />
}
