import { getAdmissionDetail } from '../actions'
import AdmissionContent from './Content'
import { stripHtml } from '@/lib/string.utils'
import { notFound } from 'next/navigation'

export async function generateMetadata({ params }) {
  const { id } = await params
  try {
    const admission = await getAdmissionDetail(id)

    if (!admission) return { title: 'Admission' }

    const title = admission.program?.title || 'Admission Detail'
    const description = (
      stripHtml(
        admission.description || admission.eligibility_criteria || ''
      ).trim() ||
      `${title} admission in Nepal: review application dates, eligibility requirements and college details.`
    ).substring(0, 160)
    const ogImage = admission.collegeAdmissionCollege?.featured_img

    return {
      title: `${title}`,
      description: description,
      alternates: { canonical: `/admission/${id}` },
      openGraph: {
        title: title,
        description: description,
        url: `https://www.collegepaila.com/admission/${id}`,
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
    return { title: 'Admission' }
  }
}

export default async function AdmissionPage({ params }) {
  const { id } = await params
  let admission = null
  try {
    admission = await getAdmissionDetail(id)
  } catch (error) {
    console.error('Error fetching admission:', error)
  }

  if (!admission) {
    notFound()
  }

  return <AdmissionContent admission={admission} />
}
