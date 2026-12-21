'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, ChevronLeft, ChevronRight, MapPin } from 'lucide-react'

const RelatedSchools = ({ school }) => {
  const [schools, setSchools] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const scrollContainerRef = useRef(null)

  useEffect(() => {
    if (typeof window === 'undefined') return undefined

    let mounted = true
    const getRelatedSchools = async () => {
      setIsLoading(true)
      try {
        const response = await fetch(
          `${process.env.baseUrl}/school?page=1&limit=24`,
          {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' },
            cache: 'no-store'
          }
        )

        if (!response.ok) throw new Error('Failed to load schools')
        const data = await response.json()
        const items = (data.items || []).map((item) => ({
          id: item.id,
          name: item.name,
          location: [item.address?.city, item.address?.district]
            .filter(Boolean)
            .join(', '),
          slug: item.slug,
          image: item.featured_img || '/images/degreeHero.webp',
          logo: item.college_logo || '/images/collegepaila-mark.png'
        }))

        if (mounted) {
          setSchools(
            items.filter(
              (item) => item.id !== school?.id && item.id !== school?._id
            )
          )
        }
      } catch (error) {
        console.error('Error fetching schools:', error)
        if (mounted) setSchools([])
      } finally {
        if (mounted) setIsLoading(false)
      }
    }

    getRelatedSchools()
    return () => {
      mounted = false
    }
  }, [school?.id, school?._id])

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

  if (!isLoading && schools.length === 0) return null

  return (
    <section className='border-y border-line bg-sand py-10 md:py-14'>
      <div className='u-container'>
        <div className='mb-5 flex items-end justify-between gap-4 sm:mb-7'>
          <div>
            <p className='eyebrow'>Keep exploring</p>
            <h2 className='mt-2 font-display text-2xl font-semibold tracking-[-0.035em] text-ink sm:text-3xl'>
              Schools to consider
            </h2>
            <p className='mt-2 max-w-xl text-sm leading-6 text-muted-foreground'>
              Discover more schools and compare the options that feel right for
              you.
            </p>
          </div>
          <div className='hidden shrink-0 gap-2 sm:flex'>
            <button
              type='button'
              onClick={() => scroll('left')}
              aria-label='Scroll schools left'
              className='inline-flex h-11 w-11 items-center justify-center border border-line bg-card text-ink transition-colors hover:border-brand hover:text-brand'
            >
              <ChevronLeft className='h-5 w-5' aria-hidden />
            </button>
            <button
              type='button'
              onClick={() => scroll('right')}
              aria-label='Scroll schools right'
              className='inline-flex h-11 w-11 items-center justify-center border border-line bg-card text-ink transition-colors hover:border-brand hover:text-brand'
            >
              <ChevronRight className='h-5 w-5' aria-hidden />
            </button>
          </div>
        </div>

        {isLoading ? (
          <div className='flex min-h-48 items-center justify-center border border-line bg-card text-sm font-semibold text-muted-foreground'>
            Loading schools…
          </div>
        ) : (
          <div
            ref={scrollContainerRef}
            className='no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 sm:gap-4'
          >
            {schools.map((item) => (
              <article
                key={item.id || item.slug}
                className='group w-[82vw] max-w-[320px] shrink-0 snap-start overflow-hidden border border-line bg-card transition-colors hover:border-brand/40'
              >
                <Link
                  href={`/schools/${item.slug}`}
                  aria-label={`View ${item.name}`}
                  className='block'
                >
                  <div className='relative aspect-[16/10] overflow-hidden bg-sand'>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.image}
                      alt={`${item.name} campus`}
                      loading='lazy'
                      className='h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]'
                    />
                    <span className='absolute bottom-3 left-3 grid h-12 w-12 place-items-center border border-line bg-card p-1.5'>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.logo}
                        alt=''
                        className='h-full w-full object-contain'
                        loading='lazy'
                      />
                    </span>
                  </div>
                  <div className='p-4'>
                    <h3 className='line-clamp-2 font-display text-base font-semibold leading-5 text-ink transition-colors group-hover:text-brand'>
                      {item.name}
                    </h3>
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

export default RelatedSchools
