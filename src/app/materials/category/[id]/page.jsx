import { getMaterialCategories } from '../../action'
import MaterialsCategoryContent from './Content'
import { notFound } from 'next/navigation'

export async function generateMetadata({ params }) {
    const { id } = await params
    try {
        const categories = await getMaterialCategories()
        let categoryName = ''
        
        if (id === 'unlisted') {
            categoryName = 'Unlisted Materials'
        } else {
            const category = categories.find(cat => cat.id.toString() === id)
            if (category) categoryName = category.name
        }

        const title = categoryName ? `${categoryName} Materials` : 'Study Materials'
        const description = `Browse and download ${categoryName || 'study'} materials, notes, and resources on CollegeKhoj.`

        return {
            title: title,
            description: description,
            alternates: { canonical: `/materials/category/${id}` },
            openGraph: {
                title: title,
                description: description,
                url: `https://kuncollege.com/materials/category/${id}`,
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
        return { title: 'Study Materials' }
    }
}

export default async function MaterialsCategoryPage({ params }) {
    const { id } = await params
    let categories = []
    let initialCategoryName = ''
    
    try {
        categories = await getMaterialCategories()
        if (id === 'unlisted') {
            initialCategoryName = 'Unlisted'
        } else {
            const category = categories.find(cat => cat.id.toString() === id)
            if (category) initialCategoryName = category.name
        }
    } catch (error) {
        console.error('Error fetching categories:', error)
    }

    if (!initialCategoryName && id !== 'unlisted') {
        notFound()
    }

    return (
        <MaterialsCategoryContent 
            categoryIdFromUrl={id} 
            initialCategoryName={initialCategoryName} 
            categories={categories} 
        />
    )
}
