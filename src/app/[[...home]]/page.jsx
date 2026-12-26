import React, { Suspense } from 'react'
import dynamic from 'next/dynamic'
import BannerLayout from '@/components/Frontpage/BannerLayout'
import FeaturedAdmission from '@/components/Frontpage/FeaturedAdmission'
import Colleges from '@/components/Frontpage/Colleges'
import Header from '@/components/Frontpage/Header'
import Navbar from '@/components/Frontpage/Navbar'
import ScrollReveal from '@/components/Frontpage/ScrollReveal'
import TrustStrip from '@/components/Frontpage/TrustStrip'
import ScrollToTop from '@/ui/molecules/common/ScrollToTop'
import { publicFetch } from '@/lib/publicFetch'
import { notFound } from 'next/navigation'

const ExploreLevels = dynamic(
  () => import('@/components/Frontpage/ExploreLevels')
)
const DisciplineList = dynamic(
  () => import('@/components/Frontpage/DisciplineList')
)
const FeaturedDegree = dynamic(
  () => import('@/components/Frontpage/FeaturedDegree')
)
const CollegeRankings = dynamic(
  () => import('@/components/Frontpage/CollegeRankings')
)
const HomeStories = dynamic(() => import('@/components/Frontpage/HomeStories'))
const HomeCTA = dynamic(() => import('@/components/Frontpage/HomeCTA'))
const Footer = dynamic(() => import('@/components/Frontpage/Footer'))

const topBannerPositions = [1, 2, 3]

async function HomeBanners() {
  try {
    const data = await publicFetch(
      `${process.env.baseUrl}/banner?type=FRONT_PAGE&limit=10`,
      { revalidate: 1800 }
    )
    return <BannerLayout banners={data.items || []} positions={topBannerPositions} />
  } catch (error) {
    console.error('Error fetching banners:', error)
    return null
  }
}

async function HomeFeaturedColleges() {
  try {
    const data = await publicFetch(
      `${process.env.baseUrl}/college?limit=8&page=1&isFeatured=true`,
      { revalidate: 1800 }
    )
    return <Colleges colleges={data.items || []} />
  } catch (error) {
    console.error('Error fetching featured colleges:', error)
    return <Colleges colleges={[]} />
  }
}

const BannerFallback = () => (
  <div className='u-container grid grid-cols-1 gap-3 py-2 sm:grid-cols-2 md:gap-4 lg:grid-cols-3' aria-hidden='true'>
    {[0, 1, 2].map((item) => (
      <div
        key={item}
        className='aspect-[4/1.2] animate-pulse rounded-2xl bg-sand'
      />
    ))}
  </div>
)

const FeaturedCollegesFallback = () => (
  <section className='u-container mb-6 mt-3 md:mb-8 md:mt-4' aria-hidden='true'>
    <div className='mb-3 h-6 w-40 animate-pulse rounded bg-sand' />
    <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'>
      {[0, 1, 2, 3].map((item) => (
        <div
          key={item}
          className='h-64 animate-pulse rounded-[1.5rem] border border-line bg-card'
        />
      ))}
    </div>
  </section>
)

export const metadata = {
  title: 'Colleges, Courses & Scholarships in Nepal',
  alternates: {
    canonical: '/'
  },
  description:
    'Search colleges, universities and schools across Nepal. Compare degree programs, explore admission notices and find scholarships by study level, subject and location.',
  openGraph: {
    title: 'CollegePaila: Colleges, Courses & Scholarships in Nepal',
    description:
      'Search colleges, universities and schools across Nepal. Compare degree programs, explore admission notices and find scholarships by study level, subject and location.',
    url: 'https://www.collegepaila.com',
    type: 'website',
    siteName: 'CollegePaila',
    images: [
      {
        url: 'https://www.collegepaila.com/images/og-collegepaila.png',
        width: 1200,
        height: 630,
        alt: 'CollegePaila — Find the college that fits the life you want'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Colleges, Courses & Scholarships in Nepal',
    description:
      'Compare colleges and courses in Nepal, explore admissions and find scholarships by study level and subject.',
    images: ['https://www.collegepaila.com/images/og-collegepaila.png']
  }
}

export const revalidate = 300

const Page = async ({ params }) => {
  const { home } = await params
  if (home?.length) notFound()

  return (
    <div className='min-h-screen bg-background text-foreground'>
      <Header />
      <Navbar />
      <Suspense fallback={<BannerFallback />}>
        <HomeBanners />
      </Suspense>

      <main id='main' className='min-w-0'>
        <Suspense fallback={<FeaturedCollegesFallback />}>
          <HomeFeaturedColleges />
        </Suspense>
        <TrustStrip />

        <ScrollReveal as='section' className='section'>
          <div className='u-container'>
            <ExploreLevels />
          </div>
        </ScrollReveal>

        <ScrollReveal as='section' className='section-band section'>
          <div className='u-container'>
            <FeaturedAdmission />
          </div>
        </ScrollReveal>

        <ScrollReveal as='section' className='section'>
          <div className='u-container'>
            <Suspense
              fallback={<div className='h-96 animate-pulse rounded-[1.5rem] bg-card' />}
            >
              <FeaturedDegree />
            </Suspense>
          </div>
        </ScrollReveal>

        <ScrollReveal as='section' className='section pt-0'>
          <div className='u-container'>
            <Suspense
              fallback={<div className='h-64 animate-pulse rounded-[1.5rem] bg-sand' />}
            >
              <DisciplineList />
            </Suspense>
          </div>
        </ScrollReveal>

        <ScrollReveal as='section' className='section-band section'>
          <div className='u-container'>
            <Suspense
              fallback={<div className='h-96 animate-pulse rounded-[1.5rem] bg-card' />}
            >
              <CollegeRankings />
            </Suspense>
          </div>
        </ScrollReveal>

        <ScrollReveal as='section' className='section'>
          <div className='u-container'>
            <Suspense
              fallback={<div className='h-96 animate-pulse rounded-[1.5rem] bg-card' />}
            >
              <HomeStories />
            </Suspense>
          </div>
        </ScrollReveal>

        <ScrollReveal as='section' className='pb-14 md:pb-20'>
          <div className='u-container'>
            <HomeCTA />
          </div>
        </ScrollReveal>
      </main>

      <Suspense fallback={<div className='h-64 bg-sand' />}>
        <Footer />
      </Suspense>

      <ScrollToTop />
    </div>
  )
}

export default Page
