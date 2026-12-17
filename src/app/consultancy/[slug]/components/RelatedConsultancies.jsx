'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, ChevronLeft, ChevronRight, MapPin } from 'lucide-react'
import { getConsultancies } from '../../actions'

const RelatedConsultancies = ({ consultancy }) => {
  const [consultancies, setConsultancies] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const scrollContainerRef = useRef(null)

  useEffect(() => {
    let mounted = true
    const getRelatedConsultancies = async () => {
      setIsLoading(true)
      try {
        const data = await getConsultancies(1, '')
        const filtered = (data.items || []).filter(
          (item) => item.id !== consultancy?.id
        )
        if (mounted) setConsultancies(filtered.slice(0, 12))
      } catch (error) {
        console.error('Error fetching consultancies:', error)
        if (mounted) setConsultancies([])
      } finally {
        if (mounted) setIsLoading(false)
      }
    }

    getRelatedConsultancies()
    return () => {
      mounted = false
    }
  }, [consultancy?.id])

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

  if (isLoading || consultancies.length === 0) return null

  return (
    <section className='border-y border-line bg-sand py-10 md:py-14'>
      <div className='u-container'>
        <div className='mb-5 flex items-end justify-between gap-4 sm:mb-7'>
          <div>
            <p className='eyebrow'>Keep exploring</p>
            <h2 className='mt-2 font-display text-2xl font-semibold tracking-[-0.035em] text-ink sm:text-3xl'>
              Consultancies to consider
            </h2>
            <p className='mt-2 max-w-xl text-sm leading-6 text-muted-foreground'>
              Find more guidance partners for your international study plans.
            </p>
          </div>
          <div className='hidden shrink-0 gap-2 sm:flex'>
            <button
              type='button'
              onClick={() => scroll('left')}
              aria-label='Scroll consultancies left'
              className='inline-flex h-11 w-11 items-center justify-center border border-line bg-card text-ink transition-colors hover:border-brand hover:text-brand'
            >
              <ChevronLeft className='h-5 w-5' aria-hidden />
            </button>
            <button
              type='button'
              onClick={() => scroll('right')}
              aria-label='Scroll consultancies right'
              className='inline-flex h-11 w-11 items-center justify-center border border-line bg-card text-ink transition-colors hover:border-brand hover:text-brand'
            >
              <ChevronRight className='h-5 w-5' aria-hidden />
            </button>
          </div>
        </div>

        <div
          ref={scrollContainerRef}
          className='no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 sm:gap-4'
        >
          {consultancies.map((item) => {
            const address =
              typeof item?.address === 'string'
                ? (() => {
                    try {
                      return JSON.parse(item.address)
                    } catch (error) {
                      console.error(
                        'Unable to parse consultancy address:',
                        error
                      )
                      return {}
                    }
                  })()
                : item?.address || {}
            const location = [address?.street, address?.city]
              .filter(Boolean)
              .join(', ')

            return (
              <article
                key={item.id}
                className='group w-[82vw] max-w-[320px] shrink-0 snap-start overflow-hidden border border-line bg-card transition-colors hover:border-brand/40'
              >
                <Link
                  href={`/consultancy/${item.slug}`}
                  aria-label={`View ${item.title}`}
                  className='block'
                >
                  <div className='relative flex aspect-[16/10] items-center justify-center overflow-hidden bg-sand p-6'>
                    {item?.logo ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={item.logo}
                        alt={item.title || ''}
                        loading='lazy'
                        className='max-h-24 max-w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]'
                      />
                    ) : (
                      <span className='text-sm font-semibold text-muted-foreground'>
                        No logo
                      </span>
                    )}
                  </div>
                  <div className='p-4'>
                    <h3 className='line-clamp-2 font-display text-base font-semibold leading-5 text-ink transition-colors group-hover:text-brand'>
                      {item.title}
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
      </div>
    </section>
  )
}

export default RelatedConsultancies
