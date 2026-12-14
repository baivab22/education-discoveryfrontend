'use client'
import React from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const Pagination = ({
  currentPage: currentPageProp,
  totalPages: totalPagesProp,
  pagination,
  onPageChange
}) => {
  const router = useRouter()
  const searchParams = useSearchParams()

  // Support both the flat prop API and the legacy `pagination` object API.
  const currentPage = currentPageProp ?? pagination?.currentPage ?? 1
  const totalPages = totalPagesProp ?? pagination?.totalPages ?? 1

  const handlePageChange = (page) => {
    if (onPageChange) {
      onPageChange(page)
    } else {
      const params = new URLSearchParams(searchParams.toString())
      params.set('page', page)
      router.push(`?${params.toString()}`, { scroll: false })
    }
  }

  const getPageNumbers = () => {
    const pages = []
    const showMax = 5

    if (totalPages <= showMax) {
      for (let i = 1; i <= totalPages; i++) pages.push(i)
    } else {
      let start = Math.max(1, currentPage - 2)
      let end = Math.min(totalPages, start + showMax - 1)

      if (end === totalPages) {
        start = Math.max(1, end - showMax + 1)
      }

      for (let i = start; i <= end; i++) pages.push(i)
    }
    return pages
  }

  if (totalPages <= 1) return null

  const pages = getPageNumbers()

  const navButton =
    'inline-flex h-9 w-9 items-center justify-center border border-line text-ink/70 transition-colors hover:border-ink hover:text-ink disabled:pointer-events-none disabled:opacity-35'
  const numberButton =
    'inline-flex h-9 min-w-9 items-center justify-center border px-2 text-[12px] font-semibold transition-colors'

  return (
    <nav className='flex items-center gap-2' aria-label='Pagination'>
      <button
        onClick={() => handlePageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className={navButton}
        aria-label='Previous page'
      >
        <ChevronLeft className='h-4 w-4' />
      </button>

      <div className='mx-1 flex items-center gap-1.5'>
        {pages[0] > 1 && (
          <>
            <button
              onClick={() => handlePageChange(1)}
              className={`${numberButton} border-line text-ink/70 hover:border-ink hover:text-ink`}
            >
              1
            </button>
            {pages[0] > 2 && (
              <span className='px-1 text-[12px] text-muted-foreground'>…</span>
            )}
          </>
        )}

        {pages.map((pg) => (
          <button
            key={pg}
            onClick={() => handlePageChange(pg)}
            aria-current={currentPage === pg ? 'page' : undefined}
            className={`${numberButton} ${
              currentPage === pg
                ? 'border-ink bg-ink text-paper'
                : 'border-line text-ink/70 hover:border-ink hover:text-ink'
            }`}
          >
            {pg}
          </button>
        ))}

        {pages[pages.length - 1] < totalPages && (
          <>
            {pages[pages.length - 1] < totalPages - 1 && (
              <span className='px-1 text-[12px] text-muted-foreground'>…</span>
            )}
            <button
              onClick={() => handlePageChange(totalPages)}
              className={`${numberButton} border-line text-ink/70 hover:border-ink hover:text-ink`}
            >
              {totalPages}
            </button>
          </>
        )}
      </div>

      <button
        onClick={() => handlePageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className={navButton}
        aria-label='Next page'
      >
        <ChevronRight className='h-4 w-4' />
      </button>
    </nav>
  )
}

export default Pagination
