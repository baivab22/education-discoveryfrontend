'use client'

import { authFetch } from '@/app/utils/authFetch'
import SchoolCard from '@/ui/molecules/cards/SchoolCard'
import EmptyState from '@/ui/shadcn/EmptyState'
import { useRouter } from '@bprogress/next/app'
import { debounce } from 'lodash'
import { Building2, Search, X, SlidersHorizontal } from 'lucide-react'
import { usePathname, useSearchParams } from 'next/navigation'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { useSelector } from 'react-redux'
import FilterSection from './FilterSection'
import { ShimmerCard } from './ShimmerCard'
import Pagination from '@/ui/molecules/common/Pagination'
import useModalDismissal from '@/hooks/useModalDismissal'

// Helper to construct School filter params
const buildSchoolQueryParams = (page, filters = {}, q = '') => {
  const params = new URLSearchParams()
  params.append('page', page.toString())
  params.append('limit', q ? '1000' : '24')

  params.append('institute_level', 'school')

  if (q) params.append('q', q)

  if (filters.board_ids && filters.board_ids.length > 0) {
    params.append('board_ids', filters.board_ids.join(','))
  }

  if (filters.stream_ids && filters.stream_ids.length > 0) {
    params.append('stream_ids', filters.stream_ids.join(','))
  }

  if (filters.type && filters.type.length > 0) {
    const typeValue = Array.isArray(filters.type)
      ? filters.type.join(',')
      : filters.type
    params.append('type', typeValue)
  }

  return params
}

// Client-side fetch functions
const fetchSchoolsFromAPI = async (page = 1, filters = {}, q = '') => {
  try {
    const queryParams = buildSchoolQueryParams(page, filters, q)
    const url = `${process.env.baseUrl}/school?${queryParams.toString()}`

    const response = await fetch(url, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
      cache: 'no-store'
    })

    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`)

    const data = await response.json()

    return {
      schools:
        data.items?.map((school) => ({
          name: school.name,
          location: (() => {
            const city = school.address?.city || ''
            const district = school.address?.district || ''
            const parts = [city, district].filter(Boolean)
            return parts.length > 0 ? parts.join(', ') : null
          })(),
          description: school.description || 'No description available.',
          googleMapUrl: school.google_map_url,
          instituteType: school.institute_type || 'Unknown',
          slug: school.slug,
          collegeId: school.id,
          collegeImage: school.featured_img || school.image,
          logo: school.college_logo || 'default_logo.png',
          tags: [
            ...(school.boards || []).map((b) => b.name),
            ...(school.streams || []).map((s) => s.name)
          ],
          universityName:
            school.university?.fullname || school.university?.name,
          is_verified: school.is_verified
        })) || [],
      pagination: data.pagination || {
        currentPage: 1,
        totalPages: 1,
        totalCount: data.items?.length || 0
      }
    }
  } catch (error) {
    console.error('Failed to fetch schools:', error)
    return {
      schools: [],
      pagination: { currentPage: 1, totalPages: 1, totalCount: 0 }
    }
  }
}

const fetchSchoolBoardsFromAPI = async (searchQuery = '') => {
  try {
    const queryParams = new URLSearchParams()
    if (searchQuery) queryParams.append('q', searchQuery)
    const url = `${process.env.baseUrl}/school/boards?${queryParams.toString()}`

    const response = await fetch(url, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
      cache: 'no-store'
    })

    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`)

    const data = await response.json()
    return data.items || []
  } catch (error) {
    console.error('Failed to fetch school boards:', error)
    return []
  }
}

const fetchSchoolStreamsFromAPI = async (searchQuery = '') => {
  try {
    const queryParams = new URLSearchParams()
    if (searchQuery) queryParams.append('q', searchQuery)
    const url = `${process.env.baseUrl}/school/streams?${queryParams.toString()}`

    const response = await fetch(url, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
      cache: 'no-store'
    })

    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`)

    const data = await response.json()
    return data.items || []
  } catch (error) {
    console.error('Failed to fetch school streams:', error)
    return []
  }
}

const SchoolFinder = () => {
  const router = useRouter()
  const searchParams = useSearchParams()
  const pathname = usePathname()

  // Initial values from URL
  const initialSearch = searchParams.get('q') || ''
  const initialPage = parseInt(searchParams.get('page')) || 1
  const initialBoardIds =
    searchParams.get('board_ids')?.split(',').filter(Boolean) || []
  const initialStreamIds =
    searchParams.get('stream_ids')?.split(',').filter(Boolean) || []
  const initialType = searchParams.get('type')?.split(',').filter(Boolean) || []

  const [schools, setSchools] = useState([])
  const [pagination, setPagination] = useState({
    totalPages: 1,
    currentPage: initialPage,
    totalCount: 0
  })
  const [isLoading, setIsLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState(initialSearch)
  const [isSearching, setIsSearching] = useState(false)

  // Filter Input States (for search within filters)
  const [filterInputs, setFilterInputs] = useState({
    type: '',
    board: '',
    stream: ''
  })
  const [showMobileFilters, setShowMobileFilters] = useState(false)
  useModalDismissal(showMobileFilters, () => setShowMobileFilters(false))

  const [boards, setBoards] = useState([])
  const [streams, setStreams] = useState([])
  const [isBoardsLoading, setIsBoardsLoading] = useState(false)
  const [isStreamsLoading, setIsStreamsLoading] = useState(false)

  // Selected Filter Values
  const [selectedFilters, setSelectedFilters] = useState({
    board_ids: initialBoardIds,
    stream_ids: initialStreamIds,
    type: initialType
  })

  const user = useSelector((state) => state.user.data)
  const [wishlistCollegeIds, setWishlistCollegeIds] = useState(new Set())

  // Initial Fetch for Boards and Streams
  useEffect(() => {
    const initFilters = async () => {
      setIsBoardsLoading(true)
      setIsStreamsLoading(true)
      const boardsData = await fetchSchoolBoardsFromAPI()
      const streamsData = await fetchSchoolStreamsFromAPI()
      setBoards(boardsData.map((b) => ({ id: String(b.id), name: b.name })))
      setStreams(streamsData.map((s) => ({ id: String(s.id), name: s.name })))
      setIsBoardsLoading(false)
      setIsStreamsLoading(false)
    }
    initFilters()
  }, [])

  // Static Filter Options
  const staticOptions = useMemo(
    () => ({
      type: [
        { id: 'public', name: 'Public' },
        { id: 'private', name: 'Private' }
      ]
    }),
    []
  )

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

  // Fetch Wishlist
  useEffect(() => {
    const fetchWishlist = async () => {
      if (!user?.id) return setWishlistCollegeIds(new Set())
      try {
        const response = await authFetch(
          `${process.env.baseUrl}/wishlist?user_id=${user.id}`
        )
        if (response.ok) {
          const data = await response.json()
          setWishlistCollegeIds(
            new Set(
              (data.items || []).map((item) => item.college?.id).filter(Boolean)
            )
          )
        }
      } catch (error) {
        setWishlistCollegeIds(new Set())
      }
    }
    fetchWishlist()
  }, [user?.id])

  // Sync state on URL change
  useEffect(() => {
    const q = searchParams.get('q') || ''
    const pg = parseInt(searchParams.get('page')) || 1
    const bids = searchParams.get('board_ids')?.split(',').filter(Boolean) || []
    const sids =
      searchParams.get('stream_ids')?.split(',').filter(Boolean) || []
    const t = searchParams.get('type')?.split(',').filter(Boolean) || []

    setSearchQuery(q)
    setPagination((prev) => ({ ...prev, currentPage: pg }))
    setSelectedFilters({ board_ids: bids, stream_ids: sids, type: t })
  }, [searchParams])

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [searchParams])

  const debouncedSearchUpdate = useMemo(
    () =>
      debounce(async (query) => {
        updateURL({ q: query, page: 1 })
      }, 500),
    [updateURL]
  )

  useEffect(() => {
    if (searchQuery !== initialSearch) {
      debouncedSearchUpdate(searchQuery)
      return () => debouncedSearchUpdate.cancel()
    }
  }, [searchQuery, initialSearch, debouncedSearchUpdate])

  // Main Data Fetch
  useEffect(() => {
    const fetchData = async () => {
      const q = searchParams.get('q') || ''
      const pg = parseInt(searchParams.get('page')) || 1
      const filters = {
        board_ids:
          searchParams.get('board_ids')?.split(',').filter(Boolean) || [],
        stream_ids:
          searchParams.get('stream_ids')?.split(',').filter(Boolean) || [],
        type: searchParams.get('type')?.split(',').filter(Boolean) || []
      }

      setIsLoading(true)
      if (q) setIsSearching(true)

      try {
        const data = await fetchSchoolsFromAPI(pg, filters, q)
        setSchools(data.schools)
        setPagination(data.pagination)
      } catch (err) {
        setSchools([])
      } finally {
        setIsLoading(false)
        setIsSearching(false)
      }
    }
    fetchData()
  }, [searchParams])

  const handleFilterSearchChange = async (field, value) => {
    setFilterInputs((prev) => ({ ...prev, [field]: value }))

    if (field === 'board') {
      setIsBoardsLoading(true)
      const data = await fetchSchoolBoardsFromAPI(value)
      setBoards(data.map((b) => ({ id: String(b.id), name: b.name })))
      setIsBoardsLoading(false)
    }

    if (field === 'stream') {
      setIsStreamsLoading(true)
      const data = await fetchSchoolStreamsFromAPI(value)
      setStreams(data.map((s) => ({ id: String(s.id), name: s.name })))
      setIsStreamsLoading(false)
    }
  }

  const handleFilterChange = (filterType, value) => {
    setSelectedFilters((prev) => {
      const arr = prev[filterType]
      const nextArr = arr.includes(value)
        ? arr.filter((v) => v !== value)
        : [...arr, value]

      // Update URL with selected filters
      updateURL({
        [filterType]: nextArr.join(','),
        page: 1 // Reset to first page on filter change
      })

      return {
        ...prev,
        [filterType]: nextArr
      }
    })
  }

  const filteredBoards = useMemo(() => boards, [boards])
  const filteredStreams = useMemo(() => streams, [streams])

  const filteredInstituteTypes = useMemo(
    () =>
      staticOptions.type.filter((t) =>
        t.name.toLowerCase().includes(filterInputs.type.toLowerCase())
      ),
    [filterInputs.type, staticOptions.type]
  )

  const handlePageChange = (page) => {
    if (page > 0 && page <= pagination.totalPages) {
      updateURL({ page })
    }
  }

  return (
    <div className='u-container pb-20 pt-8 md:pt-12'>
      <div className='flex flex-col justify-between gap-8 border-b border-line pb-8 md:flex-row md:items-end'>
        <div className='w-full flex-1 space-y-5'>
          <div>
            <p className='eyebrow'>Schools</p>
            <div className='mt-3 flex flex-wrap items-baseline gap-3'>
              <h1 className='display-title text-[38px] md:text-[52px]'>
                Schools <em className='text-brand'>in Nepal</em>
              </h1>
              <span className='text-sm font-medium text-muted-foreground'>
                {pagination.totalCount || '0'} results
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
                placeholder='Search by school name, city or district…'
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
          aria-label='Filter schools'
          className='sidebar-scrollbar sticky top-32 hidden max-h-[calc(100vh-160px)] w-[280px] shrink-0 self-start space-y-5 overflow-y-auto rounded-xl border border-line bg-card p-5 shadow-card lg:block'
        >
          <div className='flex items-center justify-between'>
            <span className='text-sm font-semibold text-ink'>Filters</span>
            <button
              className='text-sm font-medium text-brand transition-colors hover:text-brand-dark'
              onClick={() => {
                setSearchQuery('')
                setFilterInputs({ type: '', board: '', stream: '' })
                router.push(pathname, { scroll: false })
              }}
            >
              Clear all
            </button>
          </div>
          <FilterSection
            title='Board'
            inputField='board'
            options={filteredBoards}
            selectedValues={selectedFilters.board_ids}
            onCheckboxChange={(val) => handleFilterChange('board_ids', val)}
            defaultValue={filterInputs.board}
            onSearchChange={handleFilterSearchChange}
            isLoading={isBoardsLoading}
          />
          <FilterSection
            title='Stream'
            inputField='stream'
            options={filteredStreams}
            selectedValues={selectedFilters.stream_ids}
            onCheckboxChange={(val) => handleFilterChange('stream_ids', val)}
            defaultValue={filterInputs.stream}
            onSearchChange={handleFilterSearchChange}
            isLoading={isStreamsLoading}
          />

          <FilterSection
            title='Institute type'
            inputField='type'
            options={filteredInstituteTypes}
            selectedValues={selectedFilters.type}
            onCheckboxChange={(val) => handleFilterChange('type', val)}
            defaultValue={filterInputs.type}
            onSearchChange={handleFilterSearchChange}
          />
        </aside>

        <div className='flex-1'>
          {isLoading ? (
            <div className='grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3'>
              {Array.from({ length: 9 }).map((_, idx) => (
                <ShimmerCard key={idx} />
              ))}
            </div>
          ) : schools.length > 0 ? (
            <div className='grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3'>
              {schools.map((s, idx) => (
                <SchoolCard
                  key={s.collegeId ?? idx}
                  name={s.name}
                  location={s.location}
                  collegeId={s.collegeId}
                  slug={s.slug}
                  collegeImage={s.collegeImage}
                  instituteType={s.instituteType}
                  logo={s.logo}
                  tags={s.tags}
                  universityName={s.universityName}
                  isVerified={s.is_verified}
                  wishlistCollegeIds={wishlistCollegeIds}
                  onWishlistUpdate={setWishlistCollegeIds}
                />
              ))}
            </div>
          ) : (
            <EmptyState
              icon={Building2}
              title='No schools found'
              description="We couldn't find any schools matching your current search or filters. Try clearing some filters to see more results."
              action={{
                label: 'Clear all filters',
                onClick: () => {
                  setSearchQuery('')
                  setFilterInputs({ type: '', board: '', stream: '' })
                  router.push(pathname, { scroll: false })
                }
              }}
            />
          )}

          {pagination.totalPages > 1 && !isLoading && (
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
            aria-label='Filter schools'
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
                    router.push(pathname, { scroll: false })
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
                title='Board'
                inputField='board'
                options={filteredBoards}
                selectedValues={selectedFilters.board_ids}
                onCheckboxChange={(val) => handleFilterChange('board_ids', val)}
                defaultValue={filterInputs.board}
                onSearchChange={handleFilterSearchChange}
                isLoading={isBoardsLoading}
              />
              <FilterSection
                title='Stream'
                inputField='stream'
                options={filteredStreams}
                selectedValues={selectedFilters.stream_ids}
                onCheckboxChange={(val) =>
                  handleFilterChange('stream_ids', val)
                }
                defaultValue={filterInputs.stream}
                onSearchChange={handleFilterSearchChange}
                isLoading={isStreamsLoading}
              />

              <FilterSection
                title='Institute type'
                inputField='type'
                options={filteredInstituteTypes}
                selectedValues={selectedFilters.type}
                onCheckboxChange={(val) => handleFilterChange('type', val)}
                defaultValue={filterInputs.type}
                onSearchChange={handleFilterSearchChange}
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

export default SchoolFinder
