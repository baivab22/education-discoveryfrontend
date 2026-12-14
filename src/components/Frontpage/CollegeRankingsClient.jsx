'use client'

import React, { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Trophy
} from 'lucide-react'
import SectionHeading from '@/ui/molecules/SectionHeading'

const rankStyles = [
  'bg-marigold text-ink',
  'bg-ink/10 text-ink',
  'bg-clay/15 text-clay'
]

const CollegeRankingsClient = ({ rankings = [] }) => {
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(false)
  const scrollContainerRef = useRef(null)

  const checkScrollButtons = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } =
        scrollContainerRef.current
      setCanScrollLeft(scrollLeft > 1)
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 1)
    }
  }

  useEffect(() => {
    checkScrollButtons()
    const container = scrollContainerRef.current
    if (container) {
      container.addEventListener('scroll', checkScrollButtons)
      window.addEventListener('resize', checkScrollButtons)
      return () => {
        container.removeEventListener('scroll', checkScrollButtons)
        window.removeEventListener('resize', checkScrollButtons)
      }
    }
  }, [rankings])

  const scroll = (direction) => {
    if (!scrollContainerRef.current) return
    const delta = scrollContainerRef.current.clientWidth || 360
    scrollContainerRef.current.scrollBy({
      left: direction === 'left' ? -delta : delta,
      behavior: 'smooth'
    })
    setTimeout(checkScrollButtons, 150)
  }

  if (rankings.length === 0) {
    return null
  }

  return (
    <div id='college-rankings' className='scroll-mt-28'>
      <SectionHeading
        eyebrow='Rankings'
        title='The colleges students keep coming back to.'
        description='Ranked by popularity and program strength, updated for the 2026 intake.'
        href='/top-colleges'
        linkLabel='All rankings'
      >
        <div className='hidden items-center gap-2 md:flex'>
          <button
            type='button'
            onClick={() => scroll('left')}
            disabled={!canScrollLeft}
            className='inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-card text-ink transition-colors hover:border-brand/30 hover:text-brand disabled:opacity-40'
            aria-label='Scroll rankings left'
          >
            <ChevronLeft className='h-4 w-4' />
          </button>
          <button
            type='button'
            onClick={() => scroll('right')}
            disabled={!canScrollRight}
            className='inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-card text-ink transition-colors hover:border-brand/30 hover:text-brand disabled:opacity-40'
            aria-label='Scroll rankings right'
          >
            <ChevronRight className='h-4 w-4' />
          </button>
        </div>
      </SectionHeading>

      <div className='relative -mx-5 md:-mx-8 xl:mx-0'>
        <div
          ref={scrollContainerRef}
          className='no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-5 pb-2 md:gap-5 md:px-8 xl:px-0'
        >
          {rankings.map((degreeGroup) => {
            if (!degreeGroup?.degree || !degreeGroup?.rankings?.length) {
              return null
            }

            return (
              <div
                key={degreeGroup.degree.id}
                className='flex w-[86vw] shrink-0 snap-start flex-col overflow-hidden rounded-[1.5rem] border border-line bg-card shadow-card sm:w-[360px]'
              >
                <div className='relative overflow-hidden border-b border-line bg-brand-sheen px-5 py-5 text-paper'>
                  <span
                    aria-hidden
                    className='pointer-events-none absolute -right-10 -top-12 h-32 w-32 rounded-full border border-white/12'
                  />
                  <span className='inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-[0.12em] text-marigold'>
                    <Trophy className='h-3 w-3' aria-hidden />
                    2026 ranking
                  </span>
                  <h3 className='mt-3 line-clamp-2 font-display text-[20px] font-semibold leading-[1.2] text-paper'>
                    {degreeGroup.degree.title || 'Degree'}
                    {degreeGroup.degree.short_name ? (
                      <span className='text-paper/60'>
                        {' '}
                        ({degreeGroup.degree.short_name})
                      </span>
                    ) : null}
                  </h3>
                </div>

                <ul className='flex-1 px-2.5 py-2'>
                  {degreeGroup.rankings.slice(0, 5).map((ranking) => {
                    const college = ranking.college
                    if (!college) return null

                    return (
                      <li key={ranking.id}>
                        <Link
                          href={`/colleges/${college.slug || ''}?from=top-colleges`}
                          className='group flex items-center gap-3 rounded-xl px-2.5 py-2.5 transition-colors hover:bg-sand/70'
                        >
                          <span
                            className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-display text-[12px] font-bold ${
                              rankStyles[ranking.rank - 1] ||
                              'bg-sand text-muted-foreground'
                            }`}
                          >
                            {ranking.rank}
                          </span>
                          {college.college_logo ? (
                            <span className='relative block h-9 w-9 shrink-0 overflow-hidden rounded-lg border border-line bg-card'>
                              <Image
                                src={college.college_logo}
                                alt=''
                                fill
                                sizes='36px'
                                className='object-contain p-1'
                              />
                            </span>
                          ) : (
                            <span className='flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line bg-card text-[11px] font-semibold text-muted-foreground'>
                              {college.name?.charAt(0) || '?'}
                            </span>
                          )}
                          <span className='min-w-0 flex-1 truncate text-[13.5px] font-medium text-ink/85 transition-colors group-hover:text-brand'>
                            {college.name || 'College'}
                          </span>
                          <ChevronRight
                            className='h-4 w-4 shrink-0 text-muted-foreground/50 transition-colors group-hover:text-brand'
                            aria-hidden
                          />
                        </Link>
                      </li>
                    )
                  })}
                </ul>

                <div className='border-t border-line px-5 py-3.5'>
                  <Link
                    href={`/top-colleges/${degreeGroup.slug || degreeGroup.degree.slug || ''}`}
                    className='inline-flex items-center gap-2 text-[13px] font-semibold text-brand transition-colors hover:text-brand-dark'
                  >
                    See full ranking
                    <ArrowUpRight className='h-4 w-4' aria-hidden />
                  </Link>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default CollegeRankingsClient
