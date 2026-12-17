'use client'

import { useState } from 'react'
import HTMLRenderer from '@/ui/HTMLRenderer'
import he from 'he'

const OverviewSection = ({ college }) => {
  const [isExpanded, setIsExpanded] = useState(false)
  const fullDescription = college?.description || ''
  const words = fullDescription.trim().split(/\s+/).filter(Boolean)
  const shouldTruncate = words.length > 54
  const visibleDescription =
    shouldTruncate && !isExpanded
      ? `${words.slice(0, 54).join(' ')}…`
      : fullDescription

  if (!fullDescription && !college?.content) return null

  return (
    <section className='border border-line bg-card p-5 sm:p-7'>
      <p className='eyebrow'>About the school</p>
      <h2 className='mt-2 font-display text-xl font-semibold tracking-[-0.025em] text-ink sm:text-2xl'>
        Overview
      </h2>

      {fullDescription && (
        <div className='mt-4 max-w-[70ch]'>
          <div className='text-[15px] leading-7 text-muted-foreground'>
            <HTMLRenderer
              html={he.decode(visibleDescription)}
              className='mt-0'
            />
          </div>
          {shouldTruncate && (
            <button
              type='button'
              onClick={() => setIsExpanded((expanded) => !expanded)}
              aria-expanded={isExpanded}
              className='mt-3 inline-flex min-h-10 items-center text-sm font-semibold text-brand transition-colors hover:text-brand-dark'
            >
              {isExpanded ? 'Show less' : 'Read full overview'}
            </button>
          )}
        </div>
      )}

      {college?.content && (
        <div className='prose mt-5 max-w-none border-t border-line pt-5'>
          <HTMLRenderer html={he.decode(college.content)} className='mt-0' />
        </div>
      )}
    </section>
  )
}

export default OverviewSection
