import SingleSubject from './SingleSubject'
import { getCourseBySlug } from '../../actions'
import { stripHtml } from '@/lib/string.utils'
import Footer from '../../../../components/Frontpage/Footer'
import Header from '../../../../components/Frontpage/Header'
import Navbar from '../../../../components/Frontpage/Navbar'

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
      alternates: { canonical: `/degree/single-subject/${slug}` },
      openGraph: {
        title: title,
        description: description,
        url: `https://www.collegepaila.com/degree/single-subject/${slug}`,
        type: 'website',
        siteName: 'CollegePaila'
      },
      twitter: {
        card: 'summary',
        title: title,
        description: description
      }
    }
  } catch (error) {
    return { title: 'Degree Subject' }
  }
}

export default async function Page({ params }) {
  const unwrappedParams = await params
  const slug = unwrappedParams.slug

  return (
    <>
      <Header />
      <Navbar />
      <SingleSubject slug={slug} />
      <Footer />
    </>
  )
}
