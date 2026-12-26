import { Suspense } from 'react'
import Footer from '../../components/Frontpage/Footer'
import Header from '../../components/Frontpage/Header'
import Navbar from '../../components/Frontpage/Navbar'
import Body from './components/Body'
import { publicFetch } from '@/lib/publicFetch'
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
    const data = await publicFetch(
      `${process.env.baseUrl}/college?page=1&limit=24`,
      { revalidate: 1800 }
    )
    return {
      items: data.items || [],
      pagination: data.pagination || { currentPage: 1, totalPages: 1, totalCount: data.items?.length || 0 }
    }
  } catch (error) {
    console.error('Failed to fetch initial colleges:', error)
    return { items: [], pagination: { currentPage: 1, totalPages: 1, totalCount: 0 } }
  }
}

export const revalidate = 300

async function CollegeDirectoryResults() {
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
      <Body initialColleges={items} initialPagination={pagination} />
    </>
  )
}

const CollegeDirectoryFallback = () => (
  <div className='u-container mb-20 pb-10 pt-8 md:pb-16 md:pt-12' aria-busy='true' aria-label='Loading colleges'>
    <div className='h-24 animate-pulse rounded-2xl border border-line bg-card' />
    <div className='mt-5 grid gap-5 lg:grid-cols-[280px_minmax(0,1fr)]'>
      <div className='h-72 animate-pulse rounded-2xl border border-line bg-card' />
      <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3'>
        {[0, 1, 2, 3, 4, 5].map((item) => (
          <div
            key={item}
            className='h-80 animate-pulse rounded-[1.5rem] border border-line bg-card'
          />
        ))}
      </div>
    </div>
  </div>
)

const Page = () => (
  <>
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
    <Suspense fallback={<CollegeDirectoryFallback />}>
      <CollegeDirectoryResults />
    </Suspense>
    <Footer />
  </>
)

export default Page
