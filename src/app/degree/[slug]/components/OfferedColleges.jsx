'use client'

import React, { useRef } from 'react'
import Link from 'next/link'
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { RelatedBand } from '@/ui/organisms/detail'

const OfferedColleges = ({ colleges }) => {
  const scrollContainerRef = useRef(null)

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -360, behavior: 'smooth' })
    }
  }

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 360, behavior: 'smooth' })
    }
  }

  if (!colleges || colleges.length === 0) return null

  const actions = (
    <div className='hidden items-center gap-2 sm:flex'>
      <button
        type='button'
        onClick={scrollLeft}
        className='inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-card text-ink transition-colors hover:border-brand hover:text-brand'
        aria-label='Scroll colleges left'
      >
        <ChevronLeft className='h-5 w-5' aria-hidden />
      </button>
      <button
        type='button'
        onClick={scrollRight}
        className='inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-card text-ink transition-colors hover:border-brand hover:text-brand'
        aria-label='Scroll colleges right'
      >
        <ChevronRight className='h-5 w-5' aria-hidden />
      </button>
    </div>
  )

  return (
    <RelatedBand
      eyebrow='Where to study'
      title='Offered by these colleges'
      description='Explore colleges that offer this degree and compare your options.'
      actions={actions}
    >
      <div className='relative'>
        <div
          ref={scrollContainerRef}
          className='flex gap-4 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'
        >
          {colleges.map((college, index) => {
            const slug = college.slug || college.slugs
            const name = college.name
            const location = college.address
              ? [
                  college.address.city,
                  college.address.district || college.address.state
                ]
                  .filter(Boolean)
                  .join(', ')
              : ''
            const logo =
              college.college_logo ||
              college.logo ||
              '/images/collegepaila-mark.png'

            return (
              <Link
                href={`/colleges/${slug}`}
                key={college.id || slug || index}
                className='group w-[260px] shrink-0 rounded-2xl border border-line bg-card p-5 transition-all hover:-translate-y-0.5 hover:border-brand/25 hover:shadow-card'
              >
                <div className='grid h-28 place-items-center rounded-xl border border-line bg-background p-4'>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={logo}
                    alt={name || 'College logo'}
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
                <h3 className='mt-4 font-display text-base font-semibold leading-6 text-ink transition-colors group-hover:text-brand line-clamp-2'>
                  {name}
                </h3>
                {location ? (
                  <p className='mt-1 text-sm text-muted-foreground line-clamp-1'>
                    {location}
                  </p>
                ) : null}
                <span className='mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand'>
                  View college
                  <ArrowUpRight className='h-4 w-4' aria-hidden />
                </span>
              </Link>
            )
          })}
        </div>
      </div>
    </RelatedBand>
  )
}

export default OfferedColleges
