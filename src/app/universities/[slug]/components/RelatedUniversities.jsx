'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, ChevronLeft, ChevronRight, MapPin } from 'lucide-react'
import { fetchUniversities } from '../../actions'

const RelatedUniversities = ({ university }) => {
  const [universities, setUniversities] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const scrollContainerRef = useRef(null)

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

  useEffect(() => {
    if (!university) return undefined

    let mounted = true
    const getUniversities = async () => {
      setIsLoading(true)
      try {
        const response = await fetchUniversities()
        const data = response?.items || []
        const filtered = data.filter(
          (item) => String(item.id) !== String(university?.id)
        )
        if (mounted) setUniversities(filtered)
      } catch (error) {
        console.error('Error fetching universities:', error)
        if (mounted) setUniversities([])
      } finally {
        if (mounted) setIsLoading(false)
      }
    }

    getUniversities()
    return () => {
      mounted = false
    }
  }, [university])

  if (!isLoading && universities.length === 0) return null

  return (
    <section className='border-y border-line bg-sand py-10 md:py-14'>
      <div className='u-container'>
        <div className='mb-5 flex items-end justify-between gap-4 sm:mb-7'>
          <div>
            <p className='eyebrow'>Keep exploring</p>
            <h2 className='mt-2 font-display text-2xl font-semibold tracking-[-0.035em] text-ink sm:text-3xl'>
              Universities to consider
            </h2>
            <p className='mt-2 max-w-xl text-sm leading-6 text-muted-foreground'>
              Explore more institutions and find the right fit for your goals.
            </p>
          </div>
          <div className='hidden shrink-0 gap-2 sm:flex'>
            <button
              type='button'
              onClick={() => scroll('left')}
              aria-label='Scroll universities left'
              className='inline-flex h-11 w-11 items-center justify-center border border-line bg-card text-ink transition-colors hover:border-brand hover:text-brand'
            >
              <ChevronLeft className='h-5 w-5' aria-hidden />
            </button>
            <button
              type='button'
              onClick={() => scroll('right')}
              aria-label='Scroll universities right'
              className='inline-flex h-11 w-11 items-center justify-center border border-line bg-card text-ink transition-colors hover:border-brand hover:text-brand'
            >
              <ChevronRight className='h-5 w-5' aria-hidden />
            </button>
          </div>
        </div>

        {isLoading ? (
          <div className='flex min-h-48 items-center justify-center border border-line bg-card text-sm font-semibold text-muted-foreground'>
            Loading universities…
          </div>
        ) : (
          <div
            ref={scrollContainerRef}
            className='no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 sm:gap-4'
          >
            {universities.map((item, index) => {
              const location = [item.city, item.state || item.country]
                .filter(Boolean)
                .join(', ')
              return (
                <article
                  key={item.id || item.slug || index}
                  className='group w-[82vw] max-w-[320px] shrink-0 snap-start overflow-hidden border border-line bg-card transition-colors hover:border-brand/40'
                >
                  <Link
                    href={`/universities/${item?.slug}`}
                    aria-label={`View ${item.fullname}`}
                    className='block'
                  >
                    <div className='relative flex aspect-[16/10] items-center justify-center overflow-hidden bg-sand p-6'>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={
                          item?.logo ||
                          `https://placehold.co/600x400?text=${encodeURIComponent(item?.fullname || 'University')}`
                        }
                        alt={item.fullname}
                        loading='lazy'
                        className='h-24 w-24 object-contain transition-transform duration-500 group-hover:scale-[1.03]'
                      />
                    </div>
                    <div className='p-4'>
                      <h3 className='line-clamp-2 font-display text-base font-semibold leading-5 text-ink transition-colors group-hover:text-brand'>
                        {item.fullname}
                      </h3>
                      {location && (
                        <p className='mt-2 flex items-center gap-1.5 text-sm text-muted-foreground'>
                          <MapPin
                            className='h-4 w-4 shrink-0 text-brand'
                            aria-hidden
                          />
                          <span className='truncate'>{location}</span>
                        </p>
                      )}
                      <span className='mt-4 inline-flex min-h-9 items-center gap-2 border-t border-line pt-3 text-xs font-semibold uppercase tracking-[0.08em] text-brand'>
                        View profile{' '}
                        <ArrowRight className='h-4 w-4' aria-hidden />
                      </span>
                    </div>
                  </Link>
                </article>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}

export default RelatedUniversities
