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

  let banners = []
  let featuredColleges = []

  // Fetch independent above-the-fold data in parallel (single round trip).
  const [bannerResult, collegeResult] = await Promise.allSettled([
    publicFetch(`${process.env.baseUrl}/banner?type=FRONT_PAGE&limit=10`, {
      revalidate: 1800
    }),
    publicFetch(
      `${process.env.baseUrl}/college?limit=8&page=1&isFeatured=true`,
      { revalidate: 1800 }
    )
  ])

  if (bannerResult.status === 'fulfilled') {
    banners = bannerResult.value.items || []
  } else {
    console.error('Error fetching banners:', bannerResult.reason)
  }

  if (collegeResult.status === 'fulfilled') {
    featuredColleges = collegeResult.value.items || []
  } else {
    console.error('Error fetching featured colleges:', collegeResult.reason)
  }

  return (
    <div className='min-h-screen bg-background text-foreground'>
      <Header />
      <Navbar />
      <BannerLayout banners={banners} positions={topBannerPositions} />

      <main id='main' className='min-w-0'>
        <Colleges colleges={featuredColleges} />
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
