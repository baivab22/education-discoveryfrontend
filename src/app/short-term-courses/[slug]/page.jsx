import { fetchSkillCourseBySlug } from '../actions'
import ShortTermCourseContent from './Content'
import { stripHtml } from '@/lib/string.utils'
import { notFound } from 'next/navigation'

export async function generateMetadata({ params }) {
  const { slug } = await params
  try {
    const course = await fetchSkillCourseBySlug(slug)

    if (!course) return { title: 'Skill Course' }

    const title = course.title
    const description = (
      stripHtml(course.description || course.content || '').trim() ||
      `Explore ${title}, including its subject, duration, provider and enrollment details in Nepal.`
    ).substring(0, 160)
    const ogImage = course.thumbnail_image

    return {
      title: `${title}`,
      description: description,
      alternates: { canonical: `/short-term-courses/${slug}` },
      openGraph: {
        title: title,
        description: description,
        url: `https://www.collegepaila.com/short-term-courses/${slug}`,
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
    return { title: 'Skill Course' }
  }
}

export default async function ShortTermCoursePage({ params }) {
  const { slug } = await params
  let course = null
  let error = null
  try {
    course = await fetchSkillCourseBySlug(slug)
  } catch (err) {
    console.error('Error fetching skill course:', err)
    error = err.message
  }

  if (!course && !error) {
    notFound()
  }

  return <ShortTermCourseContent course={course} error={error} />
}
