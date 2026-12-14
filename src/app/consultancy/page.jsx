'use client'

import ConsultancyCard from '@/ui/molecules/cards/ConsultancyCard'
import { CardSkeleton } from '@/ui/shadcn/CardSkeleton'
import EmptyState from '@/ui/shadcn/EmptyState'
import { debounce } from 'lodash'
import { Search, X, SlidersHorizontal } from 'lucide-react'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { IoSearch } from 'react-icons/io5'
import Footer from '../../components/Frontpage/Footer'
import Header from '../../components/Frontpage/Header'
import Navbar from '../../components/Frontpage/Navbar'
import Pagination from '@/ui/molecules/common/Pagination'
import { getConsultancies, getConsultancyLocations } from './actions'

// Memoized FilterSection with local state for performant typing
const FilterSection = React.memo(function FilterSection({
  title,
  options,
  selectedValues,
  onSelect,
  onRemove,
  placeholder = 'Search...',
  isLoading = false
}) {
  const [localSearch, setLocalSearch] = useState('')

  const filteredOptions = useMemo(() => {
    if (!localSearch) return options
    return options.filter((opt) =>
      opt.toLowerCase().includes(localSearch.toLowerCase())
    )
  }, [options, localSearch])

  return (
    <div className='border-b border-line pb-5'>
      <h3 className='mb-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-ink'>
        {title}
      </h3>
      <div className='relative mb-3 flex items-center'>
        <Search
          className='absolute left-3 h-3.5 w-3.5 text-muted-foreground'
          aria-hidden
        />
        <input
          type='text'
          value={localSearch}
          onChange={(e) => setLocalSearch(e.target.value)}
          placeholder={placeholder}
          className='w-full border border-line bg-card py-2 pl-9 pr-3 text-[12px] text-ink outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-brand'
        />
        {isLoading && (
          <div className='absolute right-3'>
            <div className='h-3.5 w-3.5 animate-spin rounded-full border-2 border-line border-t-brand'></div>
          </div>
        )}
      </div>
      <div className='thin-scrollbar mt-1 max-h-40 space-y-2 overflow-y-auto pr-2'>
        {isLoading ? (
          <div className='flex h-full items-center justify-center py-4'>
            <div className='h-4 w-4 animate-spin rounded-full border-2 border-line border-t-brand'></div>
          </div>
        ) : filteredOptions.length === 0 ? (
          <div className='py-4 text-[11px] italic text-muted-foreground'>
            No matches found
          </div>
        ) : (
          filteredOptions.map((opt, idx) => {
            const isSelected = selectedValues.includes(opt)
            return (
              <label
                key={idx}
                className='group flex cursor-pointer items-center gap-2.5'
              >
                <input
                  type='checkbox'
                  checked={isSelected}
                  onChange={() => (isSelected ? onRemove(opt) : onSelect(opt))}
                  className='h-3.5 w-3.5 cursor-pointer rounded-none border-line accent-brand'
                />
                <span className='text-[12.5px] font-medium text-ink/75 transition-colors group-hover:text-ink'>
                  {opt}
                </span>
              </label>
            )
          })
        )}
      </div>
    </div>
  )
})

export default function ConsultanciesPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const pathname = usePathname()

  // Initialization from search params
  const initialSearch = searchParams.get('q') || ''
  const initialPage = parseInt(searchParams.get('page')) || 1
  const initialCity = searchParams.get('city') || ''
  const initialDest = searchParams.get('destination') || ''

  const [searchTerm, setSearchTerm] = useState(initialSearch)
  const [consultancyData, setConsultancyData] = useState([])
  const [pagination, setPagination] = useState({
    currentPage: initialPage,
    totalPages: 1,
    totalCount: 0
  })
  const [loading, setLoading] = useState(true)
  const [isSearching, setIsSearching] = useState(false)
  const [showMobileFilters, setShowMobileFilters] = useState(false)

  // Filter Data
  const [locations, setLocations] = useState({ cities: [], destinations: [] })
  const [isLocationsLoading, setIsLocationsLoading] = useState(false)
  const [selectedCity, setSelectedCity] = useState(initialCity)
  const [selectedDestination, setSelectedDestination] = useState(initialDest)

  // URL Sync Helper
  const updateURL = useCallback(
    (params) => {
      const newParams = new URLSearchParams(searchParams.toString())
      Object.entries(params).forEach(([key, value]) => {
        if (value) {
          newParams.set(key, value)
        } else {
          newParams.delete(key)
        }
      })
      router.push(`${pathname}?${newParams.toString()}`, { scroll: false })
    },
    [searchParams, pathname, router]
  )

  // Fetch Locations/Destinations
  useEffect(() => {
    async function loadLocations() {
      setIsLocationsLoading(true)
      try {
        const res = await getConsultancyLocations()
        if (res?.data) {
          setLocations({
            cities: (res.data.cities || [])
              .map((c) => (typeof c === 'string' ? c : c.city || c.name || ''))
              .filter(Boolean),
            destinations: (res.data.destinations || [])
              .map((d) =>
                typeof d === 'string' ? d : d.country || d.name || ''
              )
              .filter(Boolean)
          })
        }
      } finally {
        setIsLocationsLoading(false)
      }
    }
    loadLocations()
  }, [])

  // Sync state with URL
  useEffect(() => {
    const q = searchParams.get('q') || ''
    const pg = parseInt(searchParams.get('page')) || 1
    const city = searchParams.get('city') || ''
    const dest = searchParams.get('destination') || ''

    setSearchTerm(q)
    setSelectedCity(city)
    setSelectedDestination(dest)
    setPagination((prev) => ({ ...prev, currentPage: pg }))
  }, [searchParams])

  // Scroll to top on URL change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [searchParams])

  // Debouncing logic (Updates URL)
  const debouncedSearch = useMemo(
    () => debounce((val) => updateURL({ q: val, page: 1 }), 500),
    [updateURL]
  )

  useEffect(() => {
    if (searchTerm !== initialSearch) {
      debouncedSearch(searchTerm)
      return () => debouncedSearch.cancel()
    }
  }, [searchTerm, initialSearch, debouncedSearch])

  // Fetch consultancies when URL params change
  useEffect(() => {
    async function fetchData() {
      const q = searchParams.get('q') || ''
      const pg = parseInt(searchParams.get('page')) || 1
      const city = searchParams.get('city') || ''
      const destination = searchParams.get('destination') || ''

      setLoading(true)
      try {
        if (q) setIsSearching(true)
        const data = await getConsultancies(pg, q, '', city, destination)
        setConsultancyData(data.items)
        setPagination((prev) => ({
          ...prev,
          totalPages: data.pagination.totalPages,
          totalCount: data.pagination.totalCount
        }))
        if (q) setIsSearching(false)
      } catch (err) {
        setConsultancyData([])
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [searchParams])

  const handlePageChange = (page) => {
    if (page > 0 && page <= pagination.totalPages) {
      updateURL({ page })
    }
  }

  const clearFilters = () => {
    setSearchTerm('')
    updateURL({ q: '', city: '', destination: '', page: 1 })
  }

  return (
    <>
      <div className='u-container pb-20 pt-8 md:pt-12'>
        {/* Header & Search Section */}
        <div className='flex flex-col justify-between gap-8 border-b border-line pb-8 md:flex-row md:items-end'>
          <div className='w-full flex-1 space-y-5'>
            <div>
              <p className='eyebrow'>Consultancies</p>
              <div className='mt-3 flex flex-wrap items-baseline gap-3'>
                <h1 className='display-title text-[38px] md:text-[52px]'>
                  Education consultancies{' '}
                  <em className='text-brand'>in Nepal</em>
                </h1>
                <span className='text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground'>
                  {pagination.totalCount || '0'} results
                </span>
              </div>
            </div>

            <div className='flex w-full items-center gap-2'>
              <div className='group relative flex flex-1 items-center border border-line bg-card px-4 transition-colors focus-within:border-brand'>
                <IoSearch
                  className='h-[18px] w-[18px] text-muted-foreground transition-colors group-focus-within:text-brand'
                  aria-hidden
                />
                <input
                  type='text'
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder='Search consultancies by name…'
                  className='w-full bg-transparent px-3 py-3.5 text-[14px] font-medium text-ink outline-none placeholder:text-muted-foreground/70'
                />
                <div className='flex items-center gap-2'>
                  {isSearching && (
                    <div className='h-4 w-4 animate-spin rounded-full border-2 border-line border-t-brand'></div>
                  )}
                  {searchTerm && (
                    <button
                      onClick={() => setSearchTerm('')}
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
          {/* Sidebar Filters */}
          <div className='sidebar-scrollbar sticky top-32 hidden max-h-[calc(100vh-160px)] w-[280px] shrink-0 self-start space-y-6 overflow-y-auto pr-2 lg:block'>
            <div className='flex items-center justify-between'>
              <span className='text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground'>
                Filters
              </span>
              {(searchTerm || selectedCity || selectedDestination) && (
                <button
                  className='text-[10px] font-semibold uppercase tracking-[0.12em] text-brand transition-colors hover:text-brand-dark'
                  onClick={clearFilters}
                >
                  Clear all
                </button>
              )}
            </div>

            <FilterSection
              title='Location'
              options={locations.cities}
              selectedValues={selectedCity ? [selectedCity] : []}
              onSelect={(val) => updateURL({ city: val, page: 1 })}
              onRemove={() => updateURL({ city: '', page: 1 })}
              placeholder='Search city...'
              isLoading={isLocationsLoading}
            />

            <FilterSection
              title='Student Destination'
              options={locations.destinations}
              selectedValues={selectedDestination ? [selectedDestination] : []}
              onSelect={(val) => updateURL({ destination: val, page: 1 })}
              onRemove={() => updateURL({ destination: '', page: 1 })}
              placeholder='Search destination...'
              isLoading={isLocationsLoading}
            />
          </div>

          {/* Main Content */}
          <div className='flex-1'>
            {loading ? (
              <div className='grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3'>
                {Array(6)
                  .fill('')
                  .map((_, idx) => (
                    <CardSkeleton key={idx} />
                  ))}
              </div>
            ) : consultancyData.length === 0 ? (
              <EmptyState
                icon={Search}
                title='No consultancies found'
                description={
                  searchTerm
                    ? `No consultancies match your search "${searchTerm}"`
                    : selectedCity || selectedDestination
                      ? 'No consultancies match the selected filters.'
                      : 'No consultancies are currently available'
                }
                action={
                  searchTerm || selectedCity || selectedDestination
                    ? {
                        label: 'Clear all filters',
                        onClick: clearFilters
                      }
                    : null
                }
              />
            ) : (
              <div className='grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3'>
                {[...consultancyData]
                  .sort(
                    (a, b) =>
                      (b.pinned === 1 ? 1 : 0) - (a.pinned === 1 ? 1 : 0)
                  )
                  .map((consultancy) => (
                    <ConsultancyCard
                      key={consultancy.id}
                      consultancy={consultancy}
                    />
                  ))}
              </div>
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
      </div>

      {/* Mobile Filter Overlay */}
      {showMobileFilters && (
        <div className='fixed inset-0 z-[100] lg:hidden'>
          <div
            className='absolute inset-0 bg-ink/50 backdrop-blur-[2px] transition-opacity'
            onClick={() => setShowMobileFilters(false)}
          />
          <div className='absolute right-0 top-0 flex h-full w-[85%] max-w-[400px] flex-col bg-paper shadow-panel'>
            <div className='sticky top-0 z-10 flex items-center justify-between border-b border-line bg-paper p-5'>
              <div>
                <p className='eyebrow'>Refine</p>
                <h2 className='mt-2 font-serif text-2xl text-ink'>Filters</h2>
              </div>
              <div className='flex items-center gap-4'>
                <button
                  className='text-[10px] font-semibold uppercase tracking-[0.12em] text-brand'
                  onClick={() => {
                    clearFilters()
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
                title='Location'
                options={locations.cities}
                selectedValues={selectedCity ? [selectedCity] : []}
                onSelect={(val) => updateURL({ city: val, page: 1 })}
                onRemove={() => updateURL({ city: '', page: 1 })}
                placeholder='Search city...'
                isLoading={isLocationsLoading}
              />

              <FilterSection
                title='Student Destination'
                options={locations.destinations}
                selectedValues={
                  selectedDestination ? [selectedDestination] : []
                }
                onSelect={(val) => updateURL({ destination: val, page: 1 })}
                onRemove={() => updateURL({ destination: '', page: 1 })}
                placeholder='Search destination...'
                isLoading={isLocationsLoading}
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
    </>
  )
}
