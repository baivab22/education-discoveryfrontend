import React from 'react'
import Header from '@/components/Frontpage/Header'
import Navbar from '@/components/Frontpage/Navbar'
import Footer from '@/components/Frontpage/Footer'
import Link from 'next/link'
import Image from 'next/image'
import { getAllRankings } from './actions'
import { Trophy, ChevronRight, GraduationCap, Building2 } from 'lucide-react'

export const metadata = {
  title: 'College Rankings in Nepal',
  alternates: { canonical: '/top-colleges' },
  description:
    'Browse college rankings in Nepal by academic program. View the institutions listed in each ranking and open college profiles to review available programs and location details.',
  openGraph: {
    title: 'College Rankings in Nepal',
    description:
      'Browse college rankings in Nepal by academic program. View the institutions listed in each ranking and open college profiles to review available programs and location details.',
    url: 'https://www.collegepaila.com/top-colleges',
    type: 'website',
    siteName: 'CollegePaila'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'College Rankings in Nepal',
    description:
      'Browse college rankings in Nepal by academic program. View the institutions listed in each ranking and open college profiles to review available programs and location details.'
  }
}

export const dynamic = 'force-dynamic'

export default async function CollegeRankingsPage() {
  const rankings = await getAllRankings()

  return (
    <div className='min-h-screen flex flex-col bg-gray-50'>
      <Header />
      <Navbar />

      <main className='flex-1 py-10 md:py-16'>
        <div className='container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl'>
          {/* Hero Section */}
          <div className='text-center mb-12 md:mb-16'>
            <div className='inline-flex items-center justify-center p-3 rounded-2xl bg-[#1E7167]/10 text-[#1E7167] mb-6'>
              <Trophy className='w-8 h-8' />
            </div>
            <h1 className='text-3xl md:text-5xl font-black text-gray-900 mb-4'>
              College <span className='text-[#1E7167]'>Rankings</span>
            </h1>
            <p className='text-lg text-gray-600 max-w-2xl mx-auto'>
              Browse college rankings in Nepal by academic program. Open a
              ranking to view listed institutions, then explore college profiles
              for available program and location details.
            </p>
          </div>

          {/* Rankings Grid */}
          {rankings.length > 0 ? (
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8'>
              {rankings.map((group) => {
                const { degree, rankings: degreeRankings } = group
                if (!degree) return null

                return (
                  <div
                    key={degree.id}
                    className='group bg-white rounded-3xl border border-gray-100 p-6 hover:border-[#1E7167] hover:shadow-2xl hover:shadow-[#1E7167]/10 transition-all duration-300'
                  >
                    <div className='flex items-start justify-between mb-6'>
                      <div className='flex items-center gap-3'>
                        <div className='p-2 rounded-xl bg-gray-50 group-hover:bg-[#1E7167]/10 transition-colors'>
                          <GraduationCap className='w-5 h-5 text-[#1E7167]' />
                        </div>
                        <h2 className='text-xl font-bold text-gray-900 group-hover:text-[#1E7167] transition-colors line-clamp-3 min-h-[4.5rem]'>
                          {degree.title}
                        </h2>
                      </div>
                    </div>

                    <div className='space-y-4 mb-8'>
                      {degreeRankings.slice(0, 3).map((r) => (
                        <div key={r.id} className='flex items-center gap-3'>
                          <span className='w-6 h-6 flex-shrink-0 flex items-center justify-center rounded-lg bg-gray-100 text-[10px] font-bold text-gray-500'>
                            #{r.rank}
                          </span>
                          <span className='text-sm font-medium text-gray-700 truncate'>
                            {r.college?.name}
                          </span>
                        </div>
                      ))}
                    </div>

                    <Link
                      href={`/top-colleges/${group.slug || degree.slug || ''}`}
                      className='inline-flex items-center justify-center w-full py-3 px-6 rounded-2xl bg-gray-50 text-[#1E7167] font-bold text-sm group-hover:bg-[#1E7167] group-hover:text-white transition-all duration-300'
                    >
                      View All Rankings
                      <ChevronRight className='w-4 h-4 ml-2' />
                    </Link>
                  </div>
                )
              })}
            </div>
          ) : (
            <div className='bg-white rounded-3xl p-12 text-center border border-gray-100'>
              <Building2 className='w-12 h-12 text-gray-200 mx-auto mb-4' />
              <p className='text-gray-500 font-medium'>
                No rankings available at the moment.
              </p>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}
