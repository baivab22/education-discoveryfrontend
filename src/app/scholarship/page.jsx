'use client'
import ScholarshipCard from '@/ui/molecules/cards/ScholarshipCard'
import { CardSkeleton } from '@/ui/shadcn/CardSkeleton'
import EmptyState from '@/ui/shadcn/EmptyState'
import { debounce } from 'lodash'
import { Award, Search, X, SlidersHorizontal } from 'lucide-react'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { useSelector } from 'react-redux'
import Pagination from '@/ui/molecules/common/Pagination'
import { fetchCategories, fetchScholarships } from './actions'

// Memoized FilterSection matching Degree/Admission Page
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

  useEffect(() => {
    setLocalSearch(defaultValue || '')
  }, [defaultValue])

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
      <div className='thin-scrollbar mt-1 max-h-48 space-y-2 overflow-y-auto pr-2'>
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
                checked={selectedValues.includes(opt.id?.toString())}
                onChange={() => onCheckboxChange(opt.id?.toString())}
                className='h-3.5 w-3.5 cursor-pointer rounded-none border-line accent-brand'
              />
              <span className='text-[12.5px] font-medium text-ink/75 transition-colors group-hover:text-ink'>
                {opt.title}
              </span>
            </label>
          ))
        )}
      </div>
    </div>
  )
})

const ScholarshipPage = () => {
  const router = useRouter()
  const searchParams = useSearchParams()
  const pathname = usePathname()
  const user = useSelector((state) => state.user?.data)

  const initialSearch = searchParams.get('q') || ''
  const initialCategory = searchParams.get('category') || ''

  const [scholarships, setScholarships] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState(initialSearch)
  const [debouncedSearch, setDebouncedSearch] = useState(initialSearch)
  const [categories, setCategories] = useState([])
  const [allCategories, setAllCategories] = useState([]) // For local filtering
  const [selectedCategory, setSelectedCategory] = useState(initialCategory)

  const [isCategoriesLoading, setIsCategoriesLoading] = useState(false)
  const [filterInput, setFilterInput] = useState('')
  const [activeOnly, setActiveOnly] = useState(
    searchParams.get('activeOnly') !== 'false'
  )
  const [showMobileFilters, setShowMobileFilters] = useState(false)
  const [isSearching, setIsSearching] = useState(false)
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalCount: 0
  })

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

  const handlePageChange = (page) => {
    if (page > 0 && page <= pagination.totalPages) {
      updateURL({ page })
    }
  }

  // Sync state with URL params
  useEffect(() => {
    const q = searchParams.get('q') || ''
    const cat = searchParams.get('category') || ''
    const active = searchParams.get('activeOnly') !== 'false'
    const pg = parseInt(searchParams.get('page')) || 1
    setSearchTerm(q)
    setDebouncedSearch(q)
    setSelectedCategory(cat)
    setActiveOnly(active)
    setPagination((prev) => ({ ...prev, currentPage: pg }))
  }, [searchParams])

  // Fetch categories on mount
  useEffect(() => {
    const getCategories = async () => {
      setIsCategoriesLoading(true)
      try {
        const data = await fetchCategories()
        setCategories(data || [])
        setAllCategories(data || [])
      } catch (error) {
        console.error('Error fetching categories:', error)
      } finally {
        setIsCategoriesLoading(false)
      }
    }
    getCategories()
  }, [])

  // Debounce main search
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

  // Fetch Scholarships when URL changes
  useEffect(() => {
    const fetchData = async () => {
      const q = searchParams.get('q') || ''
      const cat = searchParams.get('category') || ''
      const pg = parseInt(searchParams.get('page')) || 1
      const active = searchParams.get('activeOnly') !== 'false'

      setLoading(true)
      try {
        if (q) setIsSearching(true)
        const response = await fetchScholarships({
          q,
          category: cat,
          activeOnly: active,
          page: pg
        })
        setScholarships(response.scholarships || [])
        if (response.pagination) {
          setPagination(response.pagination)
        }
        if (q) setIsSearching(false)
      } catch (error) {
        console.error('Error:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [searchParams])

  // Scroll to top on URL change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [searchParams])

  const clearFilters = () => {
    setSearchTerm('')
    setSelectedCategory('')
    setFilterInput('')
    setActiveOnly(true)
    updateURL({ q: '', category: '', activeOnly: '', page: 1 })
  }

  const handleCategoryToggle = (catId) => {
    const newVal = selectedCategory === catId ? '' : catId
    setSelectedCategory(newVal)
    updateURL({ category: newVal, page: 1 })
  }

  const handleCategorySearch = (q) => {
    setFilterInput(q)
    if (!q) {
      setCategories(allCategories)
    } else {
      setCategories(
        allCategories.filter((cat) =>
          cat.title.toLowerCase().includes(q.toLowerCase())
        )
      )
    }
  }

  return (
    <div className='u-container pb-20 pt-8 md:pt-12'>
      <div className='flex flex-col justify-between gap-8 border-b border-line pb-8 md:flex-row md:items-end'>
        <div className='w-full flex-1 space-y-5'>
          <div>
            <p className='eyebrow'>Funding</p>
            <div className='mt-3 flex flex-wrap items-baseline gap-3'>
              <h1 className='display-title text-[38px] md:text-[52px]'>
                Scholarships <em className='text-brand'>in Nepal</em>
              </h1>
              <span className='text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground'>
                {pagination.totalCount || scholarships.length || '0'} results
              </span>
            </div>
          </div>

          <div className='flex w-full items-stretch gap-2'>
            <div className='group relative flex flex-1 items-center border border-line bg-card px-4 transition-colors focus-within:border-brand'>
              <Search
                className='h-[18px] w-[18px] text-muted-foreground transition-colors group-focus-within:text-brand'
                aria-hidden
              />
              <input
                type='text'
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder='Search scholarships by name…'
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
                  >
                    <X className='h-4 w-4' />
                  </button>
                )}
              </div>
            </div>

            <button
              onClick={() => setShowMobileFilters(true)}
              className='flex shrink-0 items-center justify-center border border-line bg-card px-4 text-ink transition-colors hover:border-ink lg:hidden'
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
        <div className='sidebar-scrollbar sticky top-32 hidden max-h-[calc(100vh-160px)] w-[260px] shrink-0 self-start space-y-6 overflow-y-auto pr-2 lg:block'>
          <div className='flex items-center justify-between'>
            <span className='text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground'>
              Filters
            </span>
            {(searchTerm || selectedCategory) && (
              <button
                className='text-[10px] font-semibold uppercase tracking-[0.12em] text-brand transition-colors hover:text-brand-dark'
                onClick={clearFilters}
              >
                Clear all
              </button>
            )}
          </div>
          <FilterSection
            title='Category'
            inputField='category'
            options={categories}
            selectedValues={selectedCategory ? [selectedCategory] : []}
            onCheckboxChange={handleCategoryToggle}
            defaultValue={filterInput}
            onSearchChange={(field, val) => handleCategorySearch(val)}
            isLoading={isCategoriesLoading}
          />

          <div className='border-b border-line pb-5'>
            <h3 className='mb-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-ink'>
              Options
            </h3>
            <label className='group flex cursor-pointer items-center gap-2.5'>
              <input
                type='checkbox'
                checked={activeOnly}
                onChange={(e) => {
                  const val = e.target.checked
                  setActiveOnly(val)
                  updateURL({ activeOnly: val ? '' : 'false', page: 1 })
                }}
                className='h-3.5 w-3.5 cursor-pointer rounded-none border-line accent-brand'
              />
              <span className='text-[12.5px] font-medium text-ink/75 transition-colors group-hover:text-ink'>
                Hide expired scholarships
              </span>
            </label>
          </div>
        </div>

        {/* Main Content */}
        <div className='flex-1'>
          {!loading && (
            <div className='mb-6 flex items-center justify-between border-b border-line pb-3'>
              <p className='text-[11px] font-medium uppercase tracking-[0.12em] text-muted-foreground'>
                Showing <span className='text-ink'>{scholarships.length}</span>{' '}
                results
              </p>
            </div>
          )}

          {/* Scholarships Grid */}
          {loading ? (
            <div className='grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3'>
              {Array(6)
                .fill('')
                .map((_, index) => (
                  <CardSkeleton key={index} />
                ))}
            </div>
          ) : scholarships.length === 0 ? (
            <EmptyState
              icon={Award}
              title='No scholarships found'
              description={
                searchTerm || selectedCategory
                  ? 'No scholarships match your search or filters'
                  : 'No scholarships are currently available'
              }
              action={
                searchTerm || selectedCategory
                  ? { label: 'Clear all filters', onClick: clearFilters }
                  : null
              }
            />
          ) : (
            <>
              <div className='grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3'>
                {scholarships.map((scholarship) => (
                  <ScholarshipCard
                    key={scholarship.id}
                    scholarship={scholarship}
                  />
                ))}
              </div>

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
                title='Category'
                inputField='category'
                options={categories}
                selectedValues={selectedCategory ? [selectedCategory] : []}
                onCheckboxChange={handleCategoryToggle}
                defaultValue={filterInput}
                onSearchChange={(field, val) => handleCategorySearch(val)}
                isLoading={isCategoriesLoading}
              />

              <div className='border-b border-line pb-5'>
                <h3 className='mb-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-ink'>
                  Options
                </h3>
                <label className='group flex cursor-pointer items-center gap-2.5'>
                  <input
                    type='checkbox'
                    checked={activeOnly}
                    onChange={(e) => {
                      const val = e.target.checked
                      setActiveOnly(val)
                      updateURL({ activeOnly: val ? '' : 'false', page: 1 })
                    }}
                    className='h-3.5 w-3.5 cursor-pointer rounded-none border-line accent-brand'
                  />
                  <span className='text-[12.5px] font-medium text-ink/75 transition-colors group-hover:text-ink'>
                    Hide expired scholarships
                  </span>
                </label>
              </div>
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

export default ScholarshipPage
