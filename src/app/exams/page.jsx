'use client'
import React, { useState, useEffect, useCallback, useMemo } from 'react'
import { useRouter, useSearchParams, usePathname } from 'next/navigation'
import {
  Search,
  ClipboardCheck,
  X,
  Building2,
  Layers,
  GraduationCap,
  Briefcase,
  Tag,
  SlidersHorizontal
} from 'lucide-react'
import { debounce } from 'lodash'
import EmptyState from '@/ui/shadcn/EmptyState'
import {
  fetchFaculties,
  fetchLevels,
  fetchUniversities,
  getExams,
  fetchExamCategories
} from './actions'
import ExamShimmer from './components/ExamShimmer'
import { formatDate } from '@/utils/date.util'
import Pagination from '@/ui/molecules/common/Pagination'
import ExamCard from '@/ui/molecules/cards/ExamCard'
const FilterSection = React.memo(function FilterSection({
  title,
  options,
  selectedValue,
  onSelect,
  icon: Icon,
  placeholder = 'Search...'
}) {
  const [localSearch, setLocalSearch] = useState('')

  const filteredOptions = useMemo(() => {
    return options.filter((opt) =>
      (opt.title || opt.fullname || opt.name || '')
        .toLowerCase()
        .includes(localSearch.toLowerCase())
    )
  }, [options, localSearch])

  return (
    <div className='border-b border-line pb-5'>
      <div className='mb-3 flex items-center gap-2'>
        {Icon && (
          <Icon className='h-3.5 w-3.5 text-muted-foreground' aria-hidden />
        )}
        <h3 className='text-[10px] font-semibold uppercase tracking-[0.16em] text-ink'>
          {title}
        </h3>
      </div>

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
      </div>

      <div className='thin-scrollbar max-h-48 space-y-2 overflow-y-auto pr-2'>
        {filteredOptions.length === 0 ? (
          <div className='py-4 text-[11px] italic text-muted-foreground'>
            No matches
          </div>
        ) : (
          filteredOptions.map((opt) => (
            <label
              key={opt.id}
              className='group flex cursor-pointer items-center gap-2.5'
            >
              <input
                type='checkbox'
                checked={String(selectedValue) === String(opt.id)}
                onChange={() => onSelect(opt.id)}
                className='h-3.5 w-3.5 cursor-pointer rounded-none border-line accent-brand'
              />
              <span
                className={`text-[12.5px] transition-colors ${
                  String(selectedValue) === String(opt.id)
                    ? 'font-semibold text-brand'
                    : 'font-medium text-ink/75 group-hover:text-ink'
                }`}
              >
                {opt.title || opt.fullname || opt.name}
              </span>
            </label>
          ))
        )}
      </div>
    </div>
  )
})

const EXAM_TYPES = [
  { id: 'Written', title: 'Written' },
  { id: 'Practical', title: 'Practical' },
  { id: 'Oral', title: 'Oral' }
]

export default function ExamsPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const pathname = usePathname()

  const [exams, setExams] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Filter options
  const [faculties, setFaculties] = useState([])
  const [levels, setLevels] = useState([])
  const [universities, setUniversities] = useState([])
  const [examCategories, setExamCategories] = useState([])

  // URL-synced params
  const q = searchParams.get('q') || ''
  const type = searchParams.get('type') || ''
  const levelId = searchParams.get('levelId') || ''
  const universityId = searchParams.get('universityId') || ''
  const discipline = searchParams.get('discipline') || ''
  const categoryId = searchParams.get('categoryId') || ''
  const page = parseInt(searchParams.get('page')) || 1

  const [searchInputValue, setSearchInputValue] = useState(q)
  const [isSearching, setIsSearching] = useState(false)
  const [isScrolling, setIsScrolling] = useState(false)

  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalCount: 0
  })
  const [showMobileFilters, setShowMobileFilters] = useState(false)

  const updateURL = useCallback(
    (params) => {
      const newParams = new URLSearchParams(searchParams.toString())
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== '') {
          newParams.set(key, value)
        } else {
          newParams.delete(key)
        }
      })
      router.push(`${pathname}?${newParams.toString()}`, { scroll: false })
    },
    [searchParams, pathname, router]
  )

  // Initial options fetch
  useEffect(() => {
    const getOptions = async () => {
      try {
        const [facList, levelList, uniList, catList] = await Promise.all([
          fetchFaculties(),
          fetchLevels(),
          fetchUniversities(),
          fetchExamCategories()
        ])
        setFaculties(facList || [])
        setLevels(levelList || [])
        setUniversities(uniList || [])
        setExamCategories(catList || [])
      } catch (err) {
        console.error('Error fetching options:', err)
      }
    }
    getOptions()
  }, [])

  // Sync search input with URL
  useEffect(() => {
    setSearchInputValue(q)
  }, [q])

  const debouncedSearch = useMemo(
    () => debounce((val) => updateURL({ q: val, page: 1 }), 500),
    [updateURL]
  )

  const handleSearchChange = (e) => {
    const val = e.target.value
    setSearchInputValue(val)
    debouncedSearch(val)
  }

  const fetchExams = useCallback(async () => {
    setLoading(true)
    try {
      const response = await getExams(
        page,
        q,
        type,
        levelId,
        universityId,
        discipline,
        categoryId
      )
      setExams(response.items || [])
      setPagination({
        currentPage: response.pagination.currentPage,
        totalPages: response.pagination.totalPages,
        totalCount: response.pagination.totalCount
      })
    } catch (err) {
      setError('Failed to load exams')
    } finally {
      setLoading(false)
    }
  }, [page, q, type, levelId, universityId, discipline, categoryId])

  useEffect(() => {
    fetchExams()
  }, [fetchExams])

  const handlePageChange = (newPage) => {
    setIsScrolling(true)
    updateURL({ page: newPage })
    window.scrollTo({ top: 0, behavior: 'smooth' })
    setTimeout(() => setIsScrolling(false), 500)
  }

  const clearFilters = () => {
    setSearchInputValue('')
    router.push(pathname, { scroll: false })
  }

  const handleFilterToggle = (key, val) => {
    const current = searchParams.get(key)
    const newVal = String(current) === String(val) ? '' : val
    updateURL({ [key]: newVal, page: 1 })
  }

  if (error) {
    return (
      <div className='min-h-screen flex items-center justify-center bg-gray-50'>
        <div className='bg-red-50 border border-red-100 text-red-600 px-8 py-4 rounded-2xl font-bold shadow-sm font-sans'>
          {error}
        </div>
      </div>
    )
  }

  const hasAnyFilter =
    q || type || levelId || universityId || discipline || categoryId

  return (
    <>
      <div className='u-container pb-20 pt-8 md:pt-12'>
        {/* Header Section */}
        <div className='flex flex-col justify-between gap-8 border-b border-line pb-8 md:flex-row md:items-end'>
          <div className='w-full flex-1 space-y-5'>
            <div>
              <p className='eyebrow'>Examinations</p>
              <div className='mt-3 flex flex-wrap items-baseline gap-3'>
                <h1 className='display-title text-[38px] md:text-[52px]'>
                  Entrance <em className='text-brand'>exams in Nepal</em>
                </h1>
                <span className='text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground'>
                  {pagination.totalCount} results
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
                  value={searchInputValue}
                  onChange={handleSearchChange}
                  placeholder='Search by exam title or description…'
                  className='w-full bg-transparent px-3 py-3.5 text-[14px] font-medium text-ink outline-none placeholder:text-muted-foreground/70'
                />
                <div className='flex items-center gap-2'>
                  {isSearching && (
                    <div className='h-4 w-4 animate-spin rounded-full border-2 border-line border-t-brand'></div>
                  )}
                  {searchInputValue && (
                    <button
                      onClick={() => {
                        setSearchInputValue('')
                        updateURL({ q: '', page: 1 })
                      }}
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

        {/* Sidebar + Main Grid Layout */}
        <div className='flex flex-col gap-10 pt-8 lg:flex-row lg:gap-12'>
          {/* Sidebar */}
          <aside className='sidebar-scrollbar sticky top-32 hidden max-h-[calc(100vh-160px)] w-[280px] shrink-0 self-start space-y-6 overflow-y-auto pr-2 lg:block'>
            <div className='flex items-center justify-between'>
              <span className='text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground'>
                Refine by
              </span>
              {hasAnyFilter && (
                <button
                  className='text-[10px] font-semibold uppercase tracking-[0.12em] text-brand transition-colors hover:text-brand-dark'
                  onClick={clearFilters}
                >
                  Clear all
                </button>
              )}
            </div>

            <FilterSection
              title='Exam Type'
              options={EXAM_TYPES}
              selectedValue={type}
              onSelect={(val) => handleFilterToggle('type', val)}
              icon={Briefcase}
            />

            <FilterSection
              title='Category'
              options={examCategories}
              selectedValue={categoryId}
              onSelect={(val) => handleFilterToggle('categoryId', val)}
              icon={Tag}
            />

            <FilterSection
              title='Academic Level'
              options={levels}
              selectedValue={levelId}
              onSelect={(val) => handleFilterToggle('levelId', val)}
              icon={GraduationCap}
            />

            <FilterSection
              title='Affiliation'
              options={universities}
              selectedValue={universityId}
              onSelect={(val) => handleFilterToggle('universityId', val)}
              icon={Building2}
            />

            <FilterSection
              title='Discipline'
              options={faculties}
              selectedValue={discipline}
              onSelect={(val) => handleFilterToggle('discipline', val)}
              icon={Layers}
            />
          </aside>

          {/* Main Grid Area */}
          <main className='flex-1'>
            {loading || isScrolling ? (
              <div className='grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3'>
                {[...Array(6)].map((_, i) => (
                  <ExamShimmer key={i} />
                ))}
              </div>
            ) : exams.length === 0 ? (
              <EmptyState
                icon={ClipboardCheck}
                title='No exams found'
                description={
                  hasAnyFilter
                    ? 'No exams match your current filters. Try adjusting your selections.'
                    : 'No exams are currently listed in this category.'
                }
                action={
                  hasAnyFilter
                    ? { label: 'Clear all filters', onClick: clearFilters }
                    : null
                }
              />
            ) : (
              <>
                <div className='grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3'>
                  {exams.map((exam) => (
                    <ExamCard key={exam.id} exam={exam} />
                  ))}
                </div>

                {pagination.totalPages > 1 && (
                  <div className='mt-14 flex justify-center border-t border-line pt-8'>
                    <Pagination
                      pagination={pagination}
                      onPageChange={handlePageChange}
                    />
                  </div>
                )}
              </>
            )}
          </main>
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
                title='Exam Type'
                options={EXAM_TYPES}
                selectedValue={type}
                onSelect={(val) => handleFilterToggle('type', val)}
                icon={Briefcase}
              />

              <FilterSection
                title='Category'
                options={examCategories}
                selectedValue={categoryId}
                onSelect={(val) => handleFilterToggle('categoryId', val)}
                icon={Tag}
              />

              <FilterSection
                title='Academic Level'
                options={levels}
                selectedValue={levelId}
                onSelect={(val) => handleFilterToggle('levelId', val)}
                icon={GraduationCap}
              />

              <FilterSection
                title='Affiliation'
                options={universities}
                selectedValue={universityId}
                onSelect={(val) => handleFilterToggle('universityId', val)}
                icon={Building2}
              />

              <FilterSection
                title='Discipline'
                options={faculties}
                selectedValue={discipline}
                onSelect={(val) => handleFilterToggle('discipline', val)}
                icon={Layers}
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
