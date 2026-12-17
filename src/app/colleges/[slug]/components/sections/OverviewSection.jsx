'use client'

import { useState } from 'react'
import HTMLRenderer from '@/ui/HTMLRenderer'
import { DetailSection } from '@/ui/organisms/detail'

const OverviewSection = ({ college }) => {
  const [isExpanded, setIsExpanded] = useState(false)
  const description = college?.description || ''
  const words = description.trim().split(/\s+/)
  const shouldTruncate = words.length > 54
  const visibleDescription =
    shouldTruncate && !isExpanded
      ? `${words.slice(0, 54).join(' ')}…`
      : description

  if (!description && !college?.content) return null

  return (
    <DetailSection eyebrow='About the college' title='Overview'>
      {description ? (
        <div className='max-w-[70ch]'>
          <p className='text-[15px] leading-7 text-muted-foreground'>
            {visibleDescription}
          </p>
          {shouldTruncate ? (
            <button
              type='button'
              onClick={() => setIsExpanded((expanded) => !expanded)}
              aria-expanded={isExpanded}
              className='mt-3 inline-flex min-h-10 items-center text-sm font-semibold text-brand transition-colors hover:text-brand-dark'
            >
              {isExpanded ? 'Show less' : 'Read full overview'}
            </button>
          ) : null}
        </div>
      ) : null}

      {college?.content ? (
        <div className='mt-5 border-t border-line pt-5'>
          <HTMLRenderer html={college.content} />
        </div>
      ) : null}
    </DetailSection>
  )
}

export default OverviewSection
