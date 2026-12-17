'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { ArrowUpRight, GraduationCap } from 'lucide-react'
import { fetchDegrees } from '../../actions'
import { DetailSection } from '@/ui/organisms/detail'

const RelatedCourses = ({ degree }) => {
  const [degrees, setDegrees] = useState([])
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    if (degree) {
      getDegrees()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [degree])

  const getDegrees = async () => {
    setIsLoading(true)
    try {
      const response = await fetchDegrees()
      const data = response.items || []

      const filteredDegrees = data.filter((d) => {
        const currentId = String(d.id)
        const degreeId = String(degree?.id)
        return currentId !== degreeId
      })

      setDegrees(filteredDegrees.slice(0, 6))
    } catch (error) {
      console.error('Error fetching degrees:', error)
    } finally {
      setIsLoading(false)
    }
  }

  if (isLoading) {
    return (
      <DetailSection
        id='related-degrees'
        eyebrow='Explore more'
        title='Other degrees you might like'
      >
        <p className='text-sm text-muted-foreground'>
          Loading related degrees…
        </p>
      </DetailSection>
    )
  }

  if (!degrees || degrees.length === 0) {
    return null
  }

  return (
    <DetailSection
      id='related-degrees'
      eyebrow='Explore more'
      title='Other degrees you might like'
    >
      <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-3'>
        {degrees.map((item, index) => (
          <Link
            href={`/degree/${item.slug}`}
            key={item.id || index}
            className='group flex h-full flex-col rounded-2xl border border-line bg-background p-5 transition-all hover:-translate-y-0.5 hover:border-brand/25 hover:shadow-card'
          >
            <div className='mb-4 grid h-11 w-11 place-items-center rounded-xl bg-brand/10 text-brand transition-colors group-hover:bg-brand group-hover:text-white'>
              <GraduationCap className='h-5 w-5' aria-hidden />
            </div>
            <h3 className='font-display text-base font-semibold leading-6 text-ink transition-colors group-hover:text-brand line-clamp-2'>
              {item.title}
            </h3>
            <p className='mt-2 text-sm text-muted-foreground'>
              Duration:{' '}
              <span className='font-medium text-ink'>
                {item.duration || 'N/A'}
              </span>
            </p>
            <span className='mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-brand'>
              View degree
              <ArrowUpRight className='h-4 w-4' aria-hidden />
            </span>
          </Link>
        ))}
      </div>
    </DetailSection>
  )
}

export default RelatedCourses
