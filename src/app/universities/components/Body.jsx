'use client'

import React, { useState, useEffect, useCallback, useMemo } from 'react'
import { useRouter, useSearchParams, usePathname } from 'next/navigation'
import { debounce } from 'lodash'
import { Search, Building2, X, SlidersHorizontal } from 'lucide-react'
import { useSelector } from 'react-redux'
import EmptyState from '@/ui/shadcn/EmptyState'
import UniversityShimmer from './UniversityShimmer'
import Pagination from '@/ui/molecules/common/Pagination'
import UniversityCard from './UniversityCard'
import { authFetch } from '@/app/utils/authFetch'
import useModalDismissal from '@/hooks/useModalDismissal'

// Client-side fetch functions
const fetchUniversitiesFromAPI = async (
  page = 1,
  filters = {},
  searchQuery = ''
) => {
  try {
    const queryParams = new URLSearchParams({
      page: page.toString(),
      limit: '24'
    })

    if (searchQuery) {
      queryParams.append('q', searchQuery)
    }

    // Add type filter if exists
    if (filters.type && filters.type.length > 0) {
      queryParams.append('type', filters.type[filters.type.length - 1])
    }

    const url = `${process.env.baseUrl}/university?${queryParams.toString()}`
    const response = await fetch(url, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
      cache: 'no-store'
    })

    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`)

    const data = await response.json()

    return {
      universities: data.items || [],
      pagination: {
        currentPage: data.pagination?.currentPage || 1,
        totalPages: data.pagination?.totalPages || 1,
        totalItems: data.pagination?.totalItems || 0
      }
    }
  } catch (error) {
    console.error('Failed to fetch universities:', error)
    return {
      universities: [],
      pagination: { currentPage: 1, totalPages: 1, totalItems: 0 }
    }
  }
}

// Memoized FilterSection
const FilterSection = React.memo(function FilterSection({
  title,
  options,
  selectedValues,
  onCheckboxChange
}) {
  return (
    <div className='border-b border-line pb-5'>
      <h3 className='mb-3 text-sm font-semibold text-ink'>{title}</h3>

      <div className='mt-1 space-y-2'>
        {options.map((opt, idx) => (
          <label
            key={idx}
            className='group flex cursor-pointer items-center gap-2.5'
          >
            <input
              type='checkbox'
              checked={selectedValues.includes(opt.value)}
              onChange={() => onCheckboxChange(opt.value)}
              className='h-3.5 w-3.5 cursor-pointer rounded-none border-line accent-brand'
            />
            <span className='text-sm font-medium text-ink/80 transition-colors group-hover:text-ink'>
              {opt.name}
            </span>
          </label>
        ))}
      </div>
    </div>
  )
})

const Body = () => {
  const router = useRouter()
  const searchParams = useSearchParams()
  const pathname = usePathname()

  // Initial values from URL
  const initialSearch = searchParams.get('q') || ''
  const initialPage = parseInt(searchParams.get('page')) || 1
  const initialType = searchParams.get('type') ? [searchParams.get('type')] : []

  const [universities, setUniversities] = useState([])
  const [pagination, setPagination] = useState({
    totalPages: 1,
    currentPage: initialPage,
    totalCount: 0
  })
  const [isLoading, setIsLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState(initialSearch)
  const [isSearching, setIsSearching] = useState(false)

  const [selectedFilters, setSelectedFilters] = useState({
    type: initialType
  })
  const [showMobileFilters, setShowMobileFilters] = useState(false)
  useModalDismissal(showMobileFilters, () => setShowMobileFilters(false))

  // URL Sync Helper
  const updateURL = useCallback(
    (params) => {
      const newParams = new URLSearchParams(searchParams.toString())
      Object.entries(params).forEach(([key, value]) => {
        if (value) {
          if (Array.isArray(value)) {
            if (value.length > 0) newParams.set(key, value[value.length - 1])
            else newParams.delete(key)
          } else {
            newParams.set(key, value)
          }
        } else {
          newParams.delete(key)
        }
      })
      router.push(`${pathname}?${newParams.toString()}`, { scroll: false })
    },
    [searchParams, pathname, router]
  )

  // Sync state on URL change (e.g. Back button)
  useEffect(() => {
    const q = searchParams.get('q') || ''
    const pg = parseInt(searchParams.get('page')) || 1
    const type = searchParams.get('type')

    setSearchQuery(q)
    setPagination((prev) => ({ ...prev, currentPage: pg }))
    if (type) setSelectedFilters((prev) => ({ ...prev, type: [type] }))
    else setSelectedFilters((prev) => ({ ...prev, type: [] }))
  }, [searchParams])

  // Scroll to top on URL change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [searchParams])

  const debouncedUniversitySearch = useMemo(
    () =>
      debounce(async (query) => {
        updateURL({ q: query, page: 1 })
      }, 500),
    [updateURL]
  )

  useEffect(() => {
    if (searchQuery !== initialSearch) {
      debouncedUniversitySearch(searchQuery)
      return () => debouncedUniversitySearch.cancel()
    }
  }, [searchQuery, initialSearch, debouncedUniversitySearch])

  // Fetch data when URL changes
  useEffect(() => {
    const fetchData = async () => {
      const q = searchParams.get('q') || ''
      const pg = parseInt(searchParams.get('page')) || 1
      const type = searchParams.get('type')

      setIsLoading(true)
      try {
        if (q) setIsSearching(true)

        const filters = { type: type ? [type] : [] }
        const data = await fetchUniversitiesFromAPI(pg, filters, q)

        // Deduplicate universities by ID
        const uniqueUniversities = Array.from(
          new Map(data.universities.map((u) => [u.id, u])).values()
        )

        setUniversities(uniqueUniversities)
        setPagination(data.pagination)

        if (q) setIsSearching(false)
      } catch (err) {
        setUniversities([])
      } finally {
        setIsLoading(false)
      }
    }
    fetchData()
  }, [searchParams])

  const handleFilterChange = (filterType, value) => {
    setSelectedFilters((prev) => {
      const arr = prev[filterType]
      // Toggle logic
      const newArr = arr.includes(value)
        ? arr.filter((v) => v !== value)
        : [...arr, value]

      const newFilters = {
        ...prev,
        [filterType]: newArr
      }

      // Update URL immediately for simplicity
      updateURL({ type: newArr, page: 1 }) // Reset to page 1

      return newFilters
    })
  }

  const handlePageChange = (page) => {
    if (page > 0 && page <= pagination.totalPages) {
      updateURL({ page })
    }
  }

  const instituteTypes = [
    { name: 'Public', value: 'Public' },
    { name: 'Private', value: 'Private' }
  ]

  return (
    <div className='u-container pb-20 pt-8 md:pt-12'>
      <div className='flex flex-col justify-between gap-8 border-b border-line pb-8 md:flex-row md:items-end'>
        <div className='w-full flex-1 space-y-5'>
          <div>
            <p className='eyebrow'>Universities</p>
            <div className='mt-3 flex flex-wrap items-baseline gap-3'>
              <h1 className='display-title text-[38px] md:text-[52px]'>
                Universities <em className='text-brand'>in Nepal</em>
              </h1>
              <span className='text-sm font-medium text-muted-foreground'>
                {pagination.totalItems || '0'} results
              </span>
            </div>
          </div>

          <div className='flex w-full items-center gap-2'>
            <div className='group relative flex flex-1 items-center border border-line bg-card px-4 transition-colors focus-within:border-brand'>
              <Search
                className='h-[18px] w-[18px] text-muted-foreground transition-colors group-focus-within:text-brand'
                aria-hidden
              />
              <input
                type='text'
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder='Search by university name…'
                className='w-full bg-transparent px-3 py-3.5 text-[14px] font-medium text-ink outline-none placeholder:text-muted-foreground/70'
              />
              <div className='flex items-center gap-2'>
                {isSearching && (
                  <div className='h-4 w-4 animate-spin rounded-full border-2 border-line border-t-brand'></div>
                )}
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className='p-1 text-muted-foreground transition-colors hover:text-destructive'
                    title='Clear search'
                  >
                    <X className='h-4 w-4' />
                  </button>
                )}
              </div>
            </div>
            <button
              onClick={() => setShowMobileFilters(true)}
              className='flex shrink-0 items-center justify-center border border-line bg-card p-3.5 text-ink transition-colors hover:border-ink lg:hidden'
              aria-label='Open Filters'
            >
              <SlidersHorizontal className='h-5 w-5' />
            </button>
          </div>
        </div>
      </div>

      <div className='flex flex-col gap-10 pt-8 lg:flex-row lg:gap-12'>
        <aside
          aria-label='Filter universities'
          className='sidebar-scrollbar sticky top-32 hidden max-h-[calc(100vh-160px)] w-[280px] shrink-0 self-start space-y-5 overflow-y-auto rounded-xl border border-line bg-card p-5 shadow-card lg:block'
        >
          <div className='flex items-center justify-between'>
            <span className='text-sm font-semibold text-ink'>Filters</span>
            <button
              className='text-sm font-medium text-brand transition-colors hover:text-brand-dark'
              onClick={() => {
                setSearchQuery('')
                setSelectedFilters({ type: [] })
                updateURL({ q: '', type: [], page: 1 })
              }}
            >
              Clear all
            </button>
          </div>

          <FilterSection
            title='Institute type'
            options={instituteTypes}
            selectedValues={selectedFilters.type}
            onCheckboxChange={(val) => handleFilterChange('type', val)}
          />
        </aside>

        <div className='flex-1'>
          {isLoading ? (
            <div className='grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3'>
              {Array.from({ length: 6 }).map((_, idx) => (
                <UniversityShimmer key={idx} />
              ))}
            </div>
          ) : universities.length > 0 ? (
            <div className='grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3'>
              {universities.map((uni, idx) => (
                <UniversityCard key={uni.id || idx} university={uni} />
              ))}
            </div>
          ) : (
            <EmptyState
              icon={Building2}
              title='No universities found'
              description="We couldn't find any universities matching your current search or filters."
              action={{
                label: 'Clear all filters',
                onClick: () => {
                  setSearchQuery('')
                  setSelectedFilters({ type: [] })
                  updateURL({ q: '', type: [], page: 1 })
                }
              }}
            />
          )}

          {pagination.totalPages > 1 && (
            <div className='mt-14 flex justify-center border-t border-line pt-8'>
              <Pagination
                currentPage={pagination.currentPage}
                totalPages={pagination.totalPages}
                onPageChange={handlePageChange}
              />
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Overlay */}
      {showMobileFilters && (
        <div className='fixed inset-0 z-[100] lg:hidden'>
          <div
            className='absolute inset-0 bg-ink/50 backdrop-blur-[2px] transition-opacity'
            onClick={() => setShowMobileFilters(false)}
          />
          <div
            role='dialog'
            aria-modal='true'
            aria-label='Filter universities'
            className='absolute right-0 top-0 flex h-full w-[88%] max-w-[420px] flex-col bg-paper shadow-panel'
          >
            <div className='sticky top-0 z-10 flex items-center justify-between border-b border-line bg-paper p-5'>
              <div>
                <p className='eyebrow'>Refine</p>
                <h2 className='mt-2 font-serif text-2xl text-ink'>Filters</h2>
              </div>
              <div className='flex items-center gap-4'>
                <button
                  className='text-sm font-semibold text-brand'
                  onClick={() => {
                    setSearchQuery('')
                    setSelectedFilters({ type: [] })
                    updateURL({ q: '', type: [], page: 1 })
                    setShowMobileFilters(false)
                  }}
                >
                  Reset
                </button>
                <button
                  onClick={() => setShowMobileFilters(false)}
                  className='p-2 text-ink transition-colors hover:text-brand'
                  aria-label='Close filters'
                >
                  <X className='h-5 w-5' />
                </button>
              </div>
            </div>

            <div className='sidebar-scrollbar flex-1 space-y-6 overflow-y-auto p-5'>
              <FilterSection
                title='Institute type'
                options={instituteTypes}
                selectedValues={selectedFilters.type}
                onCheckboxChange={(val) => handleFilterChange('type', val)}
              />
            </div>

            <div className='sticky bottom-0 border-t border-line bg-paper p-5'>
              <button
                onClick={() => setShowMobileFilters(false)}
                className='btn btn-primary h-12 w-full'
              >
                Apply filters
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Body
