'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import {
  ArrowRight,
  BadgeCheck,
  ChevronLeft,
  ChevronRight,
  MapPin
} from 'lucide-react'
import Loader from '@/ui/molecules/Loading'

const RelatedColleges = ({ college }) => {
  const [colleges, setColleges] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const scrollContainerRef = useRef(null)

  useEffect(() => {
    const getRelatedColleges = async () => {
      try {
        const response = await fetch(
          `${process.env.baseUrl}/college?page=1&limit=24`,
          {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' },
            cache: 'no-store'
          }
        )

        if (!response.ok) throw new Error('Failed to load colleges')

        const data = await response.json()
        const items = (data.items || []).map((item) => {
          const address = item.collegeAddress || item.address || {}
          return {
            id: item.id || item._id,
            name: item.name,
            location: [address.city, address.district]
              .filter(Boolean)
              .join(', '),
            slug: item.slug,
            image: item.featured_img || item.image,
            logo: item.college_logo,
            verified: item.is_verified
          }
        })

        setColleges(
          items.filter(
            (item) => item.id !== college?.id && item.id !== college?._id
          )
        )
      } catch (error) {
        console.error('Error fetching colleges:', error)
        setColleges([])
      } finally {
        setIsLoading(false)
      }
    }

    getRelatedColleges()
  }, [college?.id, college?._id])

  const scroll = (direction) => {
    if (!scrollContainerRef.current) return
    scrollContainerRef.current.scrollBy({
      left:
        direction === 'left'
          ? -scrollContainerRef.current.clientWidth * 0.8
          : scrollContainerRef.current.clientWidth * 0.8,
      behavior: 'smooth'
    })
  }

  if (!isLoading && colleges.length === 0) return null

  return (
    <section className='border-y border-line bg-sand py-10 md:py-14'>
      <div className='u-container'>
        <div className='mb-5 flex items-end justify-between gap-4 sm:mb-7'>
          <div>
            <p className='eyebrow'>Keep exploring</p>
            <h2 className='mt-2 font-display text-2xl font-semibold tracking-[-0.035em] text-ink sm:text-3xl'>
              Colleges to consider
            </h2>
            <p className='mt-2 max-w-xl text-sm leading-6 text-muted-foreground'>
              Explore more institutions and compare the options that feel right
              for you.
            </p>
          </div>
          <div className='hidden shrink-0 gap-2 sm:flex'>
            <button
              type='button'
              onClick={() => scroll('left')}
              aria-label='Scroll colleges left'
              className='inline-flex h-11 w-11 items-center justify-center border border-line bg-card text-ink transition-colors hover:border-brand hover:text-brand'
            >
              <ChevronLeft className='h-5 w-5' aria-hidden />
            </button>
            <button
              type='button'
              onClick={() => scroll('right')}
              aria-label='Scroll colleges right'
              className='inline-flex h-11 w-11 items-center justify-center border border-line bg-card text-ink transition-colors hover:border-brand hover:text-brand'
            >
              <ChevronRight className='h-5 w-5' aria-hidden />
            </button>
          </div>
        </div>

        {isLoading ? (
          <div className='flex min-h-48 items-center justify-center border border-line bg-card'>
            <Loader fullPage={false} />
          </div>
        ) : (
          <div
            ref={scrollContainerRef}
            className='no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 sm:gap-4'
          >
            {colleges.map((item) => (
              <article
                key={item.id || item.slug}
                className='group w-[82vw] max-w-[320px] shrink-0 snap-start overflow-hidden border border-line bg-card transition-colors hover:border-brand/40'
              >
                <Link
                  href={`/colleges/${item.slug}`}
                  aria-label={`View ${item.name}`}
                  className='block'
                >
                  <div className='relative aspect-[16/10] overflow-hidden bg-sand'>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.image || '/images/cover-placeholder.svg'}
                      alt={`${item.name} campus`}
                      loading='lazy'
                      className='h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]'
                    />
                    <span className='absolute bottom-3 left-3 grid h-12 w-12 place-items-center border border-line bg-card p-1.5'>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.logo || '/images/collegepaila-mark.png'}
                        alt=''
                        className='h-full w-full object-contain'
                        loading='lazy'
                      />
                    </span>
                  </div>

                  <div className='p-4'>
                    <div className='flex items-start gap-1.5'>
                      <h3 className='min-w-0 flex-1 line-clamp-2 font-display text-base font-semibold leading-5 text-ink transition-colors group-hover:text-brand'>
                        {item.name}
                      </h3>
                      {item.verified && (
                        <BadgeCheck
                          className='mt-0.5 h-4 w-4 shrink-0 fill-brand stroke-card'
                          aria-label='Verified institution'
                        />
                      )}
                    </div>
                    {item.location && (
                      <p className='mt-2 flex items-center gap-1.5 text-sm text-muted-foreground'>
                        <MapPin
                          className='h-4 w-4 shrink-0 text-brand'
                          aria-hidden
                        />
                        <span className='truncate'>{item.location}</span>
                      </p>
                    )}
                    <span className='mt-4 inline-flex min-h-9 items-center gap-2 border-t border-line pt-3 text-xs font-semibold uppercase tracking-[0.08em] text-brand'>
                      View profile{' '}
                      <ArrowRight className='h-4 w-4' aria-hidden />
                    </span>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export default RelatedColleges
