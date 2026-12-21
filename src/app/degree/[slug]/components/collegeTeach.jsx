'use client'

import React from 'react'
import Link from 'next/link'
import { ArrowUpRight, Building2 } from 'lucide-react'
import { DetailSection } from '@/ui/organisms/detail'

const CollegeTeach = ({ degree }) => {
  if (!degree || !degree.colleges || degree.colleges.length === 0) {
    return null
  }

  return (
    <DetailSection
      id='offering-colleges'
      eyebrow='Where to study'
      title='Colleges offering this course'
    >
      <div className='grid grid-cols-1 gap-4 sm:grid-cols-2'>
        {degree.colleges.map((college, index) => (
          <Link
            key={college.id || index}
            href={`/colleges/${college.slug || college.slugs || ''}`}
            className='group flex items-center gap-4 rounded-2xl border border-line bg-background p-4 transition-all hover:-translate-y-0.5 hover:border-brand/25 hover:shadow-card'
          >
            <div className='grid h-16 w-16 shrink-0 place-items-center overflow-hidden rounded-xl border border-line bg-card p-2'>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={
                  college.college_logo ||
                  college.logo ||
                  '/images/collegepaila-mark.png'
                }
                alt={college.name || 'College'}
                className='h-full w-full object-contain'
                onError={(event) => {
                  if (
                    event.currentTarget.src.endsWith(
                      '/images/collegepaila-mark.png'
                    )
                  )
                    return
                  event.currentTarget.src = '/images/collegepaila-mark.png'
                }}
              />
            </div>
            <div className='min-w-0 flex-1'>
              <p className='font-display text-base font-semibold leading-6 text-ink transition-colors group-hover:text-brand line-clamp-2'>
                {college.name}
              </p>
              <p className='mt-1 inline-flex items-center gap-1 text-sm font-semibold text-brand'>
                <Building2 className='h-3.5 w-3.5' aria-hidden />
                View college
              </p>
            </div>
            <ArrowUpRight
              className='h-4 w-4 shrink-0 text-muted-foreground transition-colors group-hover:text-brand'
              aria-hidden
            />
          </Link>
        ))}
      </div>
    </DetailSection>
  )
}

export default CollegeTeach
