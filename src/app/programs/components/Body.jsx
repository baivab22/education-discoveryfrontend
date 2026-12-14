'use client'

import React, { useState, useEffect, useMemo, useCallback } from 'react'
import { useRouter, useSearchParams, usePathname } from 'next/navigation'
import { debounce } from 'lodash'
import { Search, X, Loader2, BookOpen, SlidersHorizontal } from 'lucide-react'
import ProgramCard from '@/ui/molecules/cards/ProgramCard'
import EmptyState from '@/ui/shadcn/EmptyState'
import Pagination from '@/ui/molecules/common/Pagination'
import useModalDismissal from '@/hooks/useModalDismissal'
import { getPrograms, getUniversities, getLevels } from '../actions'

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
    <div className='rounded-xl border border-line bg-card p-5 shadow-card'>
      <div className='mb-4 flex items-center justify-between'>
        <h3 className='text-sm font-semibold text-ink'>{title}</h3>
      </div>
      <div className='relative flex items-center mb-4'>
        <Search
          className='absolute left-3 h-4 w-4 text-muted-foreground'
          aria-hidden
        />
        <input
          type='text'
          value={localSearch}
          onChange={handleInputChange}
          placeholder={`Search ${title.toLowerCase()}...`}
          className='w-full rounded-lg border border-line bg-background py-2.5 pl-9 pr-3 text-sm text-ink outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/15 placeholder:text-muted-foreground'
        />
        {isLoading && (
          <div className='absolute right-3'>
            <Loader2 className='h-4 w-4 animate-spin text-brand' />
          </div>
        )}
      </div>
      <div className='thin-scrollbar mt-2 max-h-48 space-y-2 overflow-y-auto pr-2'>
        {options.length === 0 ? (
          <div className='py-6 text-center text-sm text-muted-foreground'>
            No matches
          </div>
        ) : (
          options.map((opt) => (
            <label
              key={opt.id}
              className='flex items-center gap-3 group cursor-pointer'
            >
              <input
                type='checkbox'
                checked={selectedValues.includes(String(opt.id))}
                onChange={() => onCheckboxChange(opt.id)}
                className='h-4 w-4 rounded border-line accent-brand focus-visible:ring-2 focus-visible:ring-brand'
              />
              <span className='text-sm font-medium text-ink/80 transition-colors group-hover:text-brand'>
                {opt.name}
              </span>
            </label>
          ))
        )}
      </div>
    </div>
  )
})

const Body = () => {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const q = searchParams.get('q') || ''
  const page = parseInt(searchParams.get('page')) || 1
  const selectedLevelIds = useMemo(
    () => searchParams.get('level_id')?.split(',').filter(Boolean) || [],
    [searchParams]
  )
  const selectedUniversityIds = useMemo(
    () => searchParams.get('university_ids')?.split(',').filter(Boolean) || [],
    [searchParams]
  )

  const [programs, setPrograms] = useState([])
  const [pagination, setPagination] = useState({
    totalPages: 1,
    currentPage: 1,
    totalCount: 0
  })
  const [loading, setLoading] = useState(true)
  const [searchInputValue, setSearchInputValue] = useState(q)
  const [isSearching, setIsSearching] = useState(false)
  const [showMobileFilters, setShowMobileFilters] = useState(false)
  useModalDismissal(showMobileFilters, () => setShowMobileFilters(false))

  const [universities, setUniversities] = useState([])
  const [levels, setLevels] = useState([])
  const [unisLoading, setUnisLoading] = useState(false)
  const [levelsLoading, setLevelsLoading] = useState(false)
  const [filterSearch, setFilterSearch] = useState({ uni: '', level: '' })

  const updateURL = useCallback(
    (params) => {
      const newParams = new URLSearchParams(searchParams.toString())
      Object.entries(params).forEach(([key, value]) => {
        if (Array.isArray(value)) {
          if (value.length > 0) newParams.set(key, value.join(','))
          else newParams.delete(key)
        } else if (value !== undefined && value !== null && value !== '') {
          newParams.set(key, value)
        } else {
          newParams.delete(key)
        }
      })
      router.push(`${pathname}?${newParams.toString()}`, { scroll: false })
    },
    [searchParams, pathname, router]
  )

  useEffect(() => {
    const init = async () => {
      const [uRes, lRes] = await Promise.all([getUniversities(), getLevels()])
      setUniversities(uRes.map((u) => ({ id: u.id, name: u.fullname })))
      setLevels(lRes.map((l) => ({ id: l.id, name: l.title })))
    }
    init()
  }, [])

  useEffect(() => {
    const loadData = async () => {
      setLoading(true)
      try {
        const data = await getPrograms(page, {
          q,
          university_ids: selectedUniversityIds.join(','),
          level_id: selectedLevelIds.join(',')
        })
        setPrograms(data.programs)
        setPagination(data.pagination)
      } finally {
        setLoading(false)
        setIsSearching(false)
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
    }
    loadData()
  }, [page, q, selectedLevelIds, selectedUniversityIds])

  const debouncedSearch = useMemo(
    () => debounce((value) => updateURL({ q: value, page: 1 }), 500),
    [updateURL]
  )

  const handleSearchChange = (e) => {
    setSearchInputValue(e.target.value)
    setIsSearching(true)
    debouncedSearch(e.target.value)
  }

  const handleFilterChange = (type, id) => {
    const currentParam = type === 'uni' ? 'university_ids' : 'level_id'
    const currentValues =
      type === 'uni' ? selectedUniversityIds : selectedLevelIds

    const nextValues = currentValues.includes(String(id))
      ? currentValues.filter((v) => v !== String(id))
      : [...currentValues, String(id)]

    updateURL({ [currentParam]: nextValues, page: 1 })
  }

  const handleFilterSearch = async (field, value) => {
    setFilterSearch((prev) => ({ ...prev, [field]: value }))
    if (field === 'uni') {
      setUnisLoading(true)
      const res = await getUniversities(value)
      setUniversities(res.map((u) => ({ id: u.id, name: u.fullname })))
      setUnisLoading(false)
    } else {
      setLevelsLoading(true)
      const res = await getLevels(value)
      setLevels(res.map((l) => ({ id: l.id, name: l.title })))
      setLevelsLoading(false)
    }
  }

  return (
    <>
      <div className='u-container mb-20 py-10 md:py-14'>
        <div className='mb-8 border-b border-line pb-8 md:mb-10 md:pb-10'>
          <div className='mb-5'>
            <p className='eyebrow'>Program directory</p>
            <div className='mt-3 flex flex-wrap items-baseline gap-3'>
              <h1 className='display-title text-[38px] md:text-[52px]'>
                Study programs <em className='text-brand'>in Nepal</em>
              </h1>
              <span className='text-sm font-medium text-muted-foreground'>
                {pagination.totalCount || '0'} programs
              </span>
            </div>
            <p className='mt-3 max-w-2xl text-base text-muted-foreground'>
              Explore study programs by education level and university.
            </p>
          </div>

          <div className='flex w-full items-stretch gap-3'>
            <div className='group relative flex min-w-0 flex-1 items-center rounded-xl border border-line bg-card px-4 shadow-card transition-all focus-within:border-brand focus-within:ring-2 focus-within:ring-brand/15'>
              <Search
                className='h-5 w-5 shrink-0 text-muted-foreground transition-colors group-focus-within:text-brand'
                aria-hidden
              />
              <input
                type='text'
                value={searchInputValue}
                onChange={handleSearchChange}
                placeholder='Search programs, degrees or subjects…'
                aria-label='Search programs, degrees or subjects'
                className='w-full bg-transparent px-3 py-3.5 text-base text-ink outline-none placeholder:text-muted-foreground'
              />
              <div className='absolute right-4 top-1/2 flex -translate-y-1/2 items-center gap-3'>
                {isSearching && (
                  <div className='h-5 w-5 animate-spin rounded-full border-2 border-line border-t-brand'></div>
                )}
                {searchInputValue && (
                  <button
                    onClick={() => {
                      setSearchInputValue('')
                      updateURL({ q: '', page: 1 })
                    }}
                    className='rounded-full p-1 text-muted-foreground transition-colors hover:bg-sand hover:text-destructive'
                    aria-label='Clear search'
                  >
                    <X className='h-5 w-5' />
                  </button>
                )}
              </div>
            </div>

            <button
              onClick={() => setShowMobileFilters(true)}
              className='flex shrink-0 items-center justify-center rounded-xl border border-line bg-card px-4 text-ink shadow-card transition-colors hover:border-brand hover:text-brand lg:hidden'
              aria-label='Open filters'
            >
              <SlidersHorizontal className='h-5 w-5' />
            </button>
          </div>
        </div>

        <div className='flex flex-col gap-8 lg:flex-row lg:gap-10'>
          {/* Sidebar */}
          <aside
            aria-label='Filter programs'
            className='sticky top-28 hidden max-h-[calc(100vh-140px)] w-[280px] shrink-0 self-start space-y-5 overflow-y-auto rounded-xl border border-line bg-card p-5 shadow-card lg:block'
          >
            <div className='flex items-center justify-between'>
              <span className='text-sm font-semibold text-ink'>Filters</span>
              <button
                onClick={() => router.push(pathname, { scroll: false })}
                className='text-sm font-medium text-brand transition-colors hover:text-destructive'
              >
                Clear All
              </button>
            </div>

            <FilterSection
              title='Education Level'
              inputField='level'
              options={levels}
              selectedValues={selectedLevelIds}
              onCheckboxChange={(id) => handleFilterChange('level', id)}
              defaultValue={filterSearch.level}
              onSearchChange={handleFilterSearch}
              isLoading={levelsLoading}
            />

            <FilterSection
              title='University'
              inputField='uni'
              options={universities}
              selectedValues={selectedUniversityIds}
              onCheckboxChange={(id) => handleFilterChange('uni', id)}
              defaultValue={filterSearch.uni}
              onSearchChange={handleFilterSearch}
              isLoading={unisLoading}
            />
          </aside>

          {/* Content Area */}
          <div className='min-w-0 flex-1'>
            {loading ? (
              <div className='grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3'>
                {[...Array(6)].map((_, i) => (
                  <div
                    key={i}
                    className='aspect-[3/4] animate-pulse rounded-xl border border-line bg-sand'
                  />
                ))}
              </div>
            ) : programs.length > 0 ? (
              <>
                <div className='grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3'>
                  {programs.map((program) => (
                    <ProgramCard key={program.id} program={program} />
                  ))}
                </div>

                {pagination.totalPages > 1 && (
                  <div className='mt-12 flex justify-center border-t border-line pt-8'>
                    <div className='rounded-xl border border-line bg-card px-5 py-3 shadow-card'>
                      <Pagination
                        currentPage={pagination.currentPage}
                        totalPages={pagination.totalPages}
                        onPageChange={(p) => updateURL({ page: p })}
                      />
                    </div>
                  </div>
                )}
              </>
            ) : (
              <div className='py-20'>
                <EmptyState
                  icon={BookOpen}
                  title='No Programs Found'
                  description="Try adjusting your filters or search query to find what you're looking for."
                  action={{
                    label: 'Clear All Filters',
                    onClick: () => router.push(pathname, { scroll: false })
                  }}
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
            className='absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity'
            onClick={() => setShowMobileFilters(false)}
          />
          <div
            role='dialog'
            aria-modal='true'
            aria-label='Filter programs'
            className='absolute right-0 top-0 flex h-full w-[88%] max-w-[420px] flex-col bg-paper shadow-panel animate-in slide-in-from-right duration-300'
          >
            <div className='sticky top-0 z-10 flex items-center justify-between border-b border-line bg-paper p-5'>
              <div className='flex flex-col'>
                <span className='text-sm font-medium text-muted-foreground'>
                  Filters
                </span>
                <h2 className='mt-1 font-display text-xl font-semibold text-ink'>
                  Refine Results
                </h2>
              </div>
              <div className='flex items-center gap-4'>
                <button
                  className='text-sm font-semibold text-brand'
                  onClick={() => {
                    router.push(pathname, { scroll: false })
                    setShowMobileFilters(false)
                  }}
                >
                  Reset
                </button>
                <button
                  onClick={() => setShowMobileFilters(false)}
                  className='rounded-lg p-2 text-muted-foreground transition-colors hover:bg-sand hover:text-ink'
                  aria-label='Close filters'
                >
                  <X className='h-5 w-5' />
                </button>
              </div>
            </div>

            <div className='thin-scrollbar flex-1 space-y-5 overflow-y-auto p-5'>
              <FilterSection
                title='Education Level'
                inputField='level'
                options={levels}
                selectedValues={selectedLevelIds}
                onCheckboxChange={(id) => handleFilterChange('level', id)}
                defaultValue={filterSearch.level}
                onSearchChange={handleFilterSearch}
                isLoading={levelsLoading}
              />

              <FilterSection
                title='University'
                inputField='uni'
                options={universities}
                selectedValues={selectedUniversityIds}
                onCheckboxChange={(id) => handleFilterChange('uni', id)}
                defaultValue={filterSearch.uni}
                onSearchChange={handleFilterSearch}
                isLoading={unisLoading}
              />
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default Body
