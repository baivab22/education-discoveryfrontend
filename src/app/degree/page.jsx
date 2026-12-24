'use client'
import DegreeCard from '@/ui/molecules/cards/DegreeCard'
import { CardSkeleton } from '@/ui/shadcn/CardSkeleton'
import EmptyState from '@/ui/shadcn/EmptyState'
import { debounce } from 'lodash'
import { BookOpen, Search, X, SlidersHorizontal } from 'lucide-react'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import React, { useCallback, useEffect, useMemo, useState } from 'react'
import Pagination from '@/ui/molecules/common/Pagination'
import { fetchDegrees, getDiscipline } from './actions'

// Memoized FilterSection with local state for performant typing
const FilterSection = React.memo(function FilterSection({
  title,
  inputField,
  options,
  selectedValues,
  onCheckboxChange,
  defaultValue,
  onSearchChange,
  isLoading
}) {
  const [localSearch, setLocalSearch] = useState(defaultValue || '')

  const debouncedSearch = useMemo(
    () => debounce((val) => onSearchChange(inputField, val), 300),
    [onSearchChange, inputField]
  )

  const handleInputChange = (e) => {
    const val = e.target.value
    setLocalSearch(val)
    debouncedSearch(val)
  }

  // Update local search if default value changes externally (e.g. Clear All)
  useEffect(() => {
    setLocalSearch(defaultValue || '')
  }, [defaultValue])

  return (
    <div className='border-b border-line pb-5'>
      <h3 className='mb-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-ink'>
        {title}
      </h3>
      <div className='relative mb-3 flex items-center'>
        <Search className='absolute left-3 h-3.5 w-3.5 text-muted-foreground' aria-hidden />
        <input
          type='text'
          value={localSearch}
          onChange={handleInputChange}
          placeholder={`Search ${title.toLowerCase()}…`}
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
        ) : options.length === 0 ? (
          <div className='py-4 text-[11px] italic text-muted-foreground'>
            No matches found
          </div>
        ) : (
          options.map((opt, idx) => (
            <label
              key={idx}
              className='group flex cursor-pointer items-center gap-2.5'
            >
              <input
                type='checkbox'
                checked={selectedValues.includes(opt.id || opt.name)}
                onChange={() => onCheckboxChange(opt.id || opt.name)}
                className='h-3.5 w-3.5 cursor-pointer rounded-none border-line accent-brand'
              />
              <span className='text-[12.5px] font-medium text-ink/75 transition-colors group-hover:text-ink'>
                {opt.name}
              </span>
            </label>
          ))
        )}
      </div>
    </div>
  )
})

const DegreePage = () => {
  const router = useRouter()
  const searchParams = useSearchParams()
  const pathname = usePathname()

  // Initialization from search params
  const initialSearch = searchParams.get('q') || ''
  const initialDisciplines =
    searchParams.get('disciplines')?.split(',').map(Number).filter(Boolean) ||
    []
  const initialPage = parseInt(searchParams.get('page')) || 1

  const [degrees, setDegrees] = useState([])
  const [isScrolling, setIsScrolling] = useState(false)
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState(initialSearch)
  const [debouncedSearch, setDebouncedSearch] = useState(initialSearch)

  const [pagination, setPagination] = useState({
    currentPage: initialPage,
    totalPages: 1,
    totalCount: 0
  })
  const [isSearching, setIsSearching] = useState(false)
  const [selectedDisciplines, setSelectedDisciplines] =
    useState(initialDisciplines)
  const [filteredDisciplines, setFilteredDisciplines] = useState([])
  const [isDisciplinesLoading, setIsDisciplinesLoading] = useState(false)
  const [filterInput, setFilterInput] = useState('')
  const [showMobileFilters, setShowMobileFilters] = useState(false)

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
      const query = newParams.toString()
      router.push(query ? `${pathname}?${query}` : pathname, { scroll: false })
    },
    [searchParams, pathname, router]
  )

  // Sync state with URL
  useEffect(() => {
    const q = searchParams.get('q') || ''
    const discs =
      searchParams.get('disciplines')?.split(',').map(Number).filter(Boolean) ||
      []
    const pg = parseInt(searchParams.get('page')) || 1

    setSearchTerm(q)
    setDebouncedSearch(q)
    setSelectedDisciplines(discs)
    setPagination((prev) => ({ ...prev, currentPage: pg }))
  }, [searchParams])

  // Scroll to top on URL change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [searchParams])

  // Debounce search (Updates URL)
  useEffect(() => {
    setIsSearching(true)
    const handler = setTimeout(() => {
      setDebouncedSearch(searchTerm)
      setIsSearching(false)
      if (searchTerm !== initialSearch) {
        updateURL({ q: searchTerm, page: 1 })
      }
    }, 500)
    return () => clearTimeout(handler)
  }, [searchTerm, initialSearch, updateURL])

  // Disciplines update URL
  useEffect(() => {
    const currentDiscsStr = selectedDisciplines.join(',')
    if (currentDiscsStr !== (searchParams.get('disciplines') || '')) {
      updateURL({ disciplines: currentDiscsStr, page: 1 })
    }
  }, [selectedDisciplines, searchParams, updateURL])

  const fetchDisciplinesList = useCallback(async (q = '') => {
    setIsDisciplinesLoading(true)
    const data = await getDiscipline(q)
    setFilteredDisciplines(data.map((d) => ({ id: d.id, name: d.title })))
    setIsDisciplinesLoading(false)
  }, [])

  useEffect(() => {
    fetchDisciplinesList('')
  }, [fetchDisciplinesList])

  const loadDegrees = useCallback(
    async (page = 1, search = '', disciplines = []) => {
      setLoading(true)
      try {
        const response = await fetchDegrees(search, page, disciplines)
        setDegrees(response.items || [])
        setPagination((prev) => ({
          ...prev,
          totalPages: response.pagination?.totalPages ?? 1,
          totalCount: response.pagination?.totalCount ?? 0
        }))
      } catch (error) {
        console.error('Error:', error)
        setDegrees([])
      } finally {
        setLoading(false)
      }
    },
    []
  )

  // Fetch when searchParams change
  useEffect(() => {
    const q = searchParams.get('q') || ''
    const discs =
      searchParams.get('disciplines')?.split(',').map(Number).filter(Boolean) ||
      []
    const pg = parseInt(searchParams.get('page')) || 1
    loadDegrees(pg, q, discs)
  }, [searchParams, loadDegrees])

  // Handle page change
  const handlePageChange = (page) => {
    if (page > 0 && page <= pagination.totalPages) {
      updateURL({ page })
    }
  }

  const clearFilters = () => {
    setSearchTerm('')
    setSelectedDisciplines([])
    setFilterInput('')
    updateURL({ q: '', disciplines: '', page: 1 })
  }

  const handleDisciplineToggle = (disciplineId) => {
    setSelectedDisciplines((prev) =>
      prev.includes(disciplineId)
        ? prev.filter((id) => id !== disciplineId)
        : [...prev, disciplineId]
    )
  }

  return (
    <>
      <div className='u-container pb-20 pt-8 md:pt-12'>
        {/* Search Bar Section */}
        <div className='flex flex-col justify-between gap-8 border-b border-line pb-8 md:flex-row md:items-end'>
          <div className='w-full flex-1 space-y-5'>
            <div>
              <p className='eyebrow'>Programs</p>
              <div className='mt-3 flex flex-wrap items-baseline gap-3'>
                <h1 className='display-title text-[38px] md:text-[52px]'>
                  Degrees <em className='text-brand'>to study</em>
                </h1>
                <span className='text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground'>
                  {pagination.totalCount || '0'} results
                </span>
              </div>
            </div>

            <div className='flex w-full items-center gap-2'>
              <div className='group relative flex flex-1 items-center border border-line bg-card px-4 transition-colors focus-within:border-brand'>
                <Search className='h-[18px] w-[18px] text-muted-foreground transition-colors group-focus-within:text-brand' aria-hidden />
                <input
                  type='text'
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder='Degree title or short name…'
                  className='w-full bg-transparent px-3 py-3.5 text-[14px] font-medium text-ink outline-none placeholder:text-muted-foreground/70'
                />
                <div className='flex items-center gap-2'>
                  {isSearching && (
                    <div className='h-4 w-4 animate-spin rounded-full border-2 border-line border-t-brand'></div>
                  )}
                  {searchTerm && (
                    <button
                      onClick={clearFilters}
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

        {/* Sidebar & Content Section */}
        <div className='flex flex-col gap-10 pt-8 lg:flex-row lg:gap-12'>
          {/* Sidebar */}
          <div className='sidebar-scrollbar sticky top-32 hidden max-h-[calc(100vh-160px)] w-[280px] shrink-0 self-start space-y-6 overflow-y-auto pr-2 lg:block'>
            <div className='flex items-center justify-between'>
              <span className='text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground'>
                Filters
              </span>
              <button
                className='text-[10px] font-semibold uppercase tracking-[0.12em] text-brand transition-colors hover:text-brand-dark'
                onClick={clearFilters}
              >
                Clear all
              </button>
            </div>
            <FilterSection
              title='Discipline'
              inputField='discipline'
              options={filteredDisciplines}
              selectedValues={selectedDisciplines}
              onCheckboxChange={handleDisciplineToggle}
              defaultValue={filterInput}
              onSearchChange={(field, val) => {
                setFilterInput(val)
                fetchDisciplinesList(val)
              }}
              isLoading={isDisciplinesLoading}
            />
          </div>

          {/* Main Content */}
          <div className='flex-1'>
            {!loading && !isScrolling && (
              <div className='mb-6 flex items-center justify-between border-b border-line pb-3'>
                <p className='text-[11px] font-medium uppercase tracking-[0.12em] text-muted-foreground'>
                  Showing{' '}
                  <span className='text-ink'>{degrees.length}</span> of{' '}
                  <span className='text-ink'>{pagination.totalCount}</span>{' '}
                  degrees
                </p>
              </div>
            )}

            {/* Degrees Grid */}
            {loading || isScrolling ? (
              <div className='grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3'>
                {Array(6)
                  .fill('')
                  .map((_, index) => (
                    <CardSkeleton key={index} />
                  ))}
              </div>
            ) : degrees.length === 0 ? (
              <EmptyState
                icon={BookOpen}
                title='No degrees found'
                description={
                  searchTerm
                    ? 'No degrees match your search. Try a different keyword.'
                    : 'No degrees are currently available'
                }
                action={
                  searchTerm
                    ? { label: 'Clear search', onClick: clearFilters }
                    : null
                }
              />
            ) : (
              <>
                <div className='grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3'>
                  {degrees.map((degree) => (
                    <DegreeCard
                      key={degree.id ?? degree.slug}
                      degree={degree}
                    />
                  ))}
                </div>

                {/* Pagination */}
                {pagination.totalPages > 1 && (
                  <div className='mt-14 flex justify-center border-t border-line pt-8'>
                    <Pagination
                      currentPage={pagination.currentPage}
                      totalPages={pagination.totalPages}
                      onPageChange={handlePageChange}
                    />
                  </div>
                )}
              </>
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
                title='Discipline'
                inputField='discipline'
                options={filteredDisciplines}
                selectedValues={selectedDisciplines}
                onCheckboxChange={handleDisciplineToggle}
                defaultValue={filterInput}
                onSearchChange={(field, val) => {
                  setFilterInput(val)
                  fetchDisciplinesList(val)
                }}
                isLoading={isDisciplinesLoading}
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

export default DegreePage
