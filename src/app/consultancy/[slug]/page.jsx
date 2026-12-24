import { getConsultancyBySlug } from '../actions'
import ConsultancyContent from './Content'
import { stripHtml } from '@/lib/string.utils'

export async function generateMetadata({ params }) {
    const { slug } = await params
    try {
        const consultancy = await getConsultancyBySlug(slug)

        if (!consultancy) return { title: 'Consultancy' }

        const title = consultancy.title || consultancy.name
        const description = (
            stripHtml(consultancy.description || '').trim() ||
            `Review ${title}, its education services, location and contact information in Nepal.`
        ).substring(0, 160)
        const ogImage = consultancy.logo || consultancy.image

        return {
            title: `${title}`,
            description: description,
            alternates: { canonical: `/consultancy/${slug}` },
            openGraph: {
                title: title,
                description: description,
                url: `https://www.collegepaila.com/consultancy/${slug}`,
                images: ogImage ? [{ url: ogImage }] : [],
                type: 'website',
                siteName: 'CollegePaila'
            },
            twitter: {
                card: 'summary_large_image',
                title: title,
                description: description,
                images: ogImage ? [ogImage] : [],
            }
        }
    } catch (error) {
        return { title: 'Consultancy' }
    }
}

export default async function ConsultancyPage({ params }) {
    const { slug } = await params
    let consultancy = null
    try {
        consultancy = await getConsultancyBySlug(slug)
    } catch (error) {
        console.error('Error fetching consultancy:', error)
    }

    return <ConsultancyContent consultancy={consultancy} />
}
