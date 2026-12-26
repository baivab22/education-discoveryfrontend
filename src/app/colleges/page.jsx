import { Suspense } from 'react'
import Footer from '../../components/Frontpage/Footer'
import Header from '../../components/Frontpage/Header'
import Navbar from '../../components/Frontpage/Navbar'
import Body from './components/Body'
import { serializeStructuredData } from '@/lib/structuredData'

export const metadata = {
  title: 'Top Colleges in Kathmandu & Nepal | Courses, Fees & Admissions',
  alternates: {
    canonical: `${(process.env.NEXT_PUBLIC_SITE_URL || 'https://collegekhoj.com').replace(/\/$/, '')}/colleges`
  },
  description:
    'Explore top colleges in Kathmandu and across Nepal. Compare public and private colleges, affiliations, districts, courses and admissions.',
  openGraph: {
    title: 'Top Colleges in Kathmandu & Nepal | Courses, Fees & Admissions',
    description:
      'Explore top colleges in Kathmandu and across Nepal. Compare public and private colleges, affiliations, districts, courses and admissions.',
    type: 'website',
    url: `${(process.env.NEXT_PUBLIC_SITE_URL || 'https://collegekhoj.com').replace(/\/$/, '')}/colleges`,
    siteName: 'CollegePaila'
  }
}

async function getInitialColleges() {
  try {
    const response = await fetch(`${process.env.baseUrl}/college?page=1&limit=24`, {
      next: { revalidate: 300 }
    })
    if (!response.ok) return { items: [], pagination: { currentPage: 1, totalPages: 1, totalCount: 0 } }
    const data = await response.json()
    return {
      items: data.items || [],
      pagination: data.pagination || { currentPage: 1, totalPages: 1, totalCount: data.items?.length || 0 }
    }
  } catch {
    return { items: [], pagination: { currentPage: 1, totalPages: 1, totalCount: 0 } }
  }
}

export const revalidate = 300

const Page = async () => {
  const { items, pagination } = await getInitialColleges()
  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://collegekhoj.com').replace(/\/$/, '')
  const itemList = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: items.map((college, index) => ({
      '@type': 'ListItem',
      position: college.order_no_for_website ?? index + 1,
      name: college.name,
      item: `${siteUrl}/colleges/${college.slug}`
    }))
  }

  return (
    <>
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: serializeStructuredData(itemList) }}
      />
      <Header />
      <Navbar />
      <div className='u-container pt-8 md:pt-12'>
        <h1 className='font-display text-3xl font-semibold tracking-tight text-ink md:text-4xl'>
          Colleges <em className='text-brand'>in Kathmandu & Nepal</em>
        </h1>
        <p className='mt-4 max-w-4xl text-base leading-7 text-muted-foreground'>
          Explore affiliated colleges across Nepal, including Kathmandu and other districts.
          Compare private and public institutions offering IT, Management, Medical, Engineering
          and related degrees, then review each campus location and university affiliation.
        </p>
      </div>
      <Suspense fallback={null}>
        <Body initialColleges={items} initialPagination={pagination} />
      </Suspense>
      <Footer />
    </>
  )
}

export default Page
