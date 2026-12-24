import services from '@/app/apiService'
import { serializeStructuredData } from '@/lib/structuredData'
import CoursesClient from './CoursesClient'

export default async function CoursesPage() {
  let initialData = null

  try {
    const response = await services.course.getAll({ limit: 12, page: 1 })
    if (Array.isArray(response?.items) && response?.pagination) {
      initialData = {
        items: response.items,
        pagination: response.pagination
      }
    }
  } catch (error) {
    console.error('Error fetching initial courses:', error)
  }

  const courses = initialData?.items || []
  const courseItems = courses
    .filter((course) => course?.slug && course?.title)
    .map((course, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: course.title,
      url: `https://www.collegepaila.com/degree/single-subject/${encodeURIComponent(
        String(course.slug)
      )}`
    }))

  const structuredData = courseItems.length
    ? {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: 'Courses in Nepal',
        numberOfItems: courseItems.length,
        itemListElement: courseItems
      }
    : null

  return (
    <>
      {structuredData ? (
        <script
          type='application/ld+json'
          dangerouslySetInnerHTML={{
            __html: serializeStructuredData(structuredData)
          }}
        />
      ) : null}
      <CoursesClient initialData={initialData} />
    </>
  )
}
