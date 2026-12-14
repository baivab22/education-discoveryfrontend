import SingleSubject from './SingleSubject'
import { getCourseBySlug } from '../../actions'
import { stripHtml } from '@/lib/string.utils'

export async function generateMetadata({ params }) {
    const { slug } = await params
    try {
        const course = await getCourseBySlug(slug)
        if (!course) return { title: 'Degree Subject' }

        const title = `${course.title} (${course.code || ''})`
        const description = stripHtml(course.description || '').substring(0, 160)

        return {
            title: title,
            description: description,
            openGraph: {
                title: title,
                description: description,
                url: `https://merouni.com/degree/single-subject/${slug}`,
                type: 'website',
                siteName: 'CollegeKhoj'
            },
            twitter: {
                card: 'summary',
                title: title,
                description: description,
            }
        }
    } catch (error) {
        return { title: 'Degree Subject' }
    }
}

export default async function Page({ params }) {
  const unwrappedParams = await params
  const slug = unwrappedParams.slug

  return <SingleSubject slug={slug} />
}
