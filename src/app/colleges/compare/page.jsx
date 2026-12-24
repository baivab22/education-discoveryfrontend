import { getCollegesBySlugs } from '../actions'
import CompareContent from './Content'
import { stripHtml } from '@/lib/string.utils'

export async function generateMetadata({ searchParams }) {
  const sp = await searchParams
  const slugs = (sp?.slugs || '').split(',').filter(Boolean)

  if (slugs.length < 2) {
    return {
      title: 'Compare Colleges in Nepal',
      description:
        'Compare college profiles side by side, including available programs, locations and other details provided for each institution. Use the comparison to shortlist colleges for further research.',
      robots: { index: false, follow: true }
    }
  }

  let colleges = []
  try {
    colleges = await getCollegesBySlugs(slugs)
  } catch {}

  const names = colleges.map((c) => c.name).join(' vs ')
  const description = `Compare ${names} side by side on CollegePaila. Programs, facilities, fees, and more.`

  return {
    title: `Compare ${slugs.length} Colleges`,
    description: description.substring(0, 160),
    robots: { index: false, follow: true },
    openGraph: {
      title: `Compare ${names}`,
      description: description.substring(0, 160),
      url: `https://www.collegepaila.com/colleges/compare?slugs=${slugs.join(',')}`,
      type: 'website',
      siteName: 'CollegePaila'
    }
  }
}

export default async function ComparePage({ searchParams }) {
  const sp = await searchParams
  const slugString = sp?.slugs || ''
  const slugs = slugString.split(',').filter(Boolean)

  let colleges = []
  if (slugs.length > 0) {
    try {
      colleges = await getCollegesBySlugs(slugs)
    } catch (error) {
      console.error('Error fetching colleges for comparison:', error)
    }
  }

  const programSlug = sp?.program || ''

  return (
    <CompareContent
      initialColleges={colleges}
      initialSlugs={slugs}
      programSlug={programSlug}
    />
  )
}
