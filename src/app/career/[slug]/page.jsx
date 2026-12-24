import { getCareer } from '../actions'
import CareerContent from './Content'
import { stripHtml } from '@/lib/string.utils'
import { notFound } from 'next/navigation'

export async function generateMetadata({ params }) {
    const { slug } = await params
    try {
        const careerData = await getCareer(slug)
        const career = careerData.item

        if (!career) return { title: 'Career' }

        const title = career.title
        const description = (
            stripHtml(career.description || '').trim() ||
            `${title}: explore career paths, responsibilities and skills relevant to this field in Nepal.`
        ).substring(0, 160)
        const ogImage = career.featuredImage

        return {
            title: `${title}`,
            description: description,
            alternates: { canonical: `/career/${slug}` },
            openGraph: {
                title: title,
                description: description,
                url: `https://www.collegepaila.com/career/${slug}`,
                images: ogImage ? [{ url: ogImage }] : [],
                type: 'article',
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
        return { title: 'Career' }
    }
}

export default async function CareerPage({ params }) {
    const { slug } = await params
    let career = null
    try {
        const data = await getCareer(slug)
        career = data.item
    } catch (error) {
        console.error('Error fetching career:', error)
    }

    if (!career) {
        notFound()
    }

    return <CareerContent data={career} />
}
