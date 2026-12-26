'use client'

import { authFetch } from '@/app/utils/authFetch'
import CollegeCard from '@/ui/molecules/cards/CollegeCard'
import EmptyState from '@/ui/shadcn/EmptyState'
import { useRouter } from '@bprogress/next/app'
import { debounce } from 'lodash'
import {
  Building2,
  Search,
  X,
  SlidersHorizontal,
  ChevronDown
} from 'lucide-react'
import { usePathname, useSearchParams } from 'next/navigation'
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useSelector } from 'react-redux'
// Local FilterSection component
const FilterSection = React.memo(function FilterSection({
  title,
  inputField,
  options,
  selectedValues,
  onCheckboxChange,
  defaultValue,
  onSearchChange,
  isLoading,
  searchable,
  isOpen,
  onToggle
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

  useEffect(() => () => debouncedSearch.cancel(), [debouncedSearch])

  return (
    <div
      className={`relative w-full ${isOpen ? 'sm:col-span-2 lg:col-span-1' : ''}`}
    >
      <button
        type='button'
        onClick={onToggle}
        aria-expanded={isOpen}
        className={`inline-flex min-h-10 w-full items-center justify-between gap-2 rounded-xl border px-3.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 ${
          isOpen || selectedValues.length > 0
            ? 'border-brand/30 bg-brand/5 text-brand'
            : 'border-line bg-background text-ink hover:border-brand/30 hover:bg-sand/50'
        }`}
      >
        <span className='flex min-w-0 items-center gap-2'>
          <span className='truncate'>{title}</span>
          {selectedValues.length > 0 && (
            <span className='inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-brand px-1.5 text-[11px] font-bold text-white'>
              {selectedValues.length}
            </span>
          )}
        </span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 transition-transform ${
            isOpen ? 'rotate-180' : ''
          }`}
          aria-hidden
        />
      </button>
      {isOpen && (
        <div className='border-t border-line px-3.5 pb-3.5 pt-3'>
          <div className='mb-3 flex items-center justify-between gap-3'>
            <div>
              <h3 className='text-sm font-semibold text-ink'>{title}</h3>
              <p className='mt-0.5 text-xs text-muted-foreground'>
                {selectedValues.length > 0
                  ? `${selectedValues.length} selected`
                  : 'Choose one or more'}
              </p>
            </div>
            {selectedValues.length > 0 && (
              <span className='rounded-full bg-brand/10 px-2.5 py-1 text-xs font-semibold text-brand'>
                {selectedValues.length} active
              </span>
            )}
          </div>
          {searchable && (
            <div className='relative mb-2.5 flex items-center'>
              <Search
                className='absolute left-3 h-3.5 w-3.5 text-muted-foreground'
                aria-hidden
              />
              <input
                type='text'
                value={localSearch}
                onChange={handleInputChange}
                placeholder={`Search ${title.toLowerCase()}`}
                aria-label={`Search ${title.toLowerCase()} filters`}
                className='w-full rounded-lg border border-line bg-card py-2 pl-9 pr-9 text-sm text-ink outline-none transition-colors placeholder:text-muted-foreground focus:border-brand focus:ring-2 focus:ring-brand/15'
              />
              {isLoading ? (
                <span className='absolute right-3 h-3.5 w-3.5 animate-spin rounded-full border-2 border-line border-t-brand' />
              ) : localSearch ? (
                <button
                  type='button'
                  onClick={() => handleInputChange({ target: { value: '' } })}
                  className='absolute right-2 inline-flex h-6 w-6 items-center justify-center rounded-full text-muted-foreground transition hover:bg-sand hover:text-ink'
                  aria-label={`Clear ${title.toLowerCase()} search`}
                >
                  <X className='h-3.5 w-3.5' aria-hidden />
                </button>
              ) : null}
            </div>
          )}
          <div className='thin-scrollbar max-h-60 space-y-0.5 overflow-y-auto pr-1'>
            {isLoading ? (
              <div className='flex h-16 items-center justify-center'>
                <div className='h-4 w-4 animate-spin rounded-full border-2 border-line border-t-brand'></div>
              </div>
            ) : options.length === 0 ? (
              <div className='py-3 text-sm text-muted-foreground'>
                No matches found
              </div>
            ) : (
              options.map((opt, idx) => (
                <label
                  key={opt.id ?? opt.name ?? idx}
                  className={`group flex min-h-9 cursor-pointer items-center gap-2.5 rounded-lg px-2 transition-colors ${
                    selectedValues.includes(opt.id || opt.name)
                      ? 'bg-brand/5'
                      : 'hover:bg-sand/70'
                  }`}
                >
                  <input
                    type='checkbox'
                    checked={selectedValues.includes(opt.id || opt.name)}
                    onChange={() => onCheckboxChange(opt.id || opt.name)}
                    className='h-4 w-4 cursor-pointer rounded border-line accent-brand focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2'
                  />
                  <span className='text-[13px] font-medium text-ink/80 transition-colors group-hover:text-ink'>
                    {opt.name}
                  </span>
                </label>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  )
})
import UniversityCardShimmer from './UniversityShimmerCard'
import Pagination from '@/ui/molecules/common/Pagination'

// Helper to construct query params
const buildQueryParams = (page, filters = {}, q = '') => {
  const params = new URLSearchParams()
  params.append('page', page.toString())
  params.append('limit', q ? '1000' : '24')

  if (q) {
    params.append('q', q)
  }

  if (filters.degree_ids && filters.degree_ids.length > 0) {
    params.append('degree_ids', filters.degree_ids.join(','))
  }
  if (filters.districts && filters.districts.length > 0) {
    params.append('districts', filters.districts.join(','))
  }
  if (filters.university_ids && filters.university_ids.length > 0) {
    params.append('university_ids', filters.university_ids.join(','))
  }
  if (filters.type && filters.type.length > 0) {
    params.append('type', filters.type.join(','))
  }

  return params
}

// Client-side fetch functions
const fetchCollegesFromAPI = async (page = 1, filters = {}, q = '') => {
  try {
    const queryParams = buildQueryParams(page, filters, q)
    const url = `${process.env.baseUrl}/college?${queryParams.toString()}`

    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      },
      cache: 'no-store'
    })

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const data = await response.json()

    return {
      colleges:
        data.items?.map((college) => ({
          name: college.name,
          location: (() => {
            const city = college.address?.city || ''
            const district = college.address?.district || ''
            const street = college.address?.street || college.collegeAddress?.street || ''
            const parts = [street, city, district].filter(Boolean)
            return parts.length > 0 ? parts.join(', ') : null
          })(),
          description: college.description || 'No description available.',
          metaDescription: college.meta_description,
          universities: college.universities || [],
          googleMapUrl: college.google_map_url,
          instituteType: college.institute_type || 'Unknown',
          slug: college.slug,
          collegeId: college.id,
          collegeImage: college.featured_img || college.image,
          logo: college.college_logo || 'default_logo.png',
          degrees: (college.degrees || []).map((d) => ({
            id: d.id,
            title: d.title,
            short_name: d.short_name,
            slug: d.slug
          })),
          universityName:
            college.university?.fullname || college.university?.name,
          is_verified: college.is_verified
        })) || [],
      pagination: data.pagination || {
        currentPage: 1,
        totalPages: 1,
        totalCount: data.items?.length || 0
      }
    }
  } catch (error) {
    console.error('Failed to fetch colleges:', error)
    return {
      colleges: [],
      pagination: {
        currentPage: 1,
        totalPages: 1,
        totalCount: 0
      }
    }
  }
}

const fetchDegreesFromAPI = async (searchQuery = '') => {
  try {
    const queryParams = new URLSearchParams()
    if (searchQuery) {
      queryParams.append('q', searchQuery)
    }
    const url = `${process.env.baseUrl}/degree?${queryParams.toString()}`

    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      },
      cache: 'no-store'
    })

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const data = await response.json()
    return data.items || []
  } catch (error) {
    console.error('Failed to fetch degrees:', error)
    return []
  }
}

const fetchDistrictsFromAPI = async (searchQuery = '') => {
  try {
    const queryParams = new URLSearchParams()
    if (searchQuery) {
      queryParams.append('q', searchQuery)
    }
    const url = `${process.env.baseUrl}/location/districts?${queryParams.toString()}`

    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      },
      cache: 'no-store'
    })

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const json = await response.json()
    return json.data || []
  } catch (error) {
    console.error('Failed to fetch districts:', error)
    return []
  }
}

const toDistrictOption = (d) => {
  if (typeof d === 'string') return { id: d, name: d }
  return { id: String(d.id), name: d.name }
}

const mapInitialCollege = (college) => {
  const address = college.collegeAddress || college.address || {}
  const location = [address.street, address.city, address.district]
    .filter(Boolean)
    .join(', ')

  return {
    name: college.name,
    location,
    description: college.description || college.meta_description || '',
    metaDescription: college.meta_description,
    googleMapUrl: college.google_map_url,
    instituteType: college.institute_type,
    slug: college.slug,
    collegeId: college.id,
    collegeImage: college.featured_img,
    logo: college.college_logo,
    universities: college.universities || [],
    degrees: college.degrees || [],
    is_verified: college.is_verified
  }
}

const fetchAffiliationsFromAPI = async (searchQuery = '') => {
  try {
    const queryParams = new URLSearchParams()
    if (searchQuery) {
      queryParams.append('q', searchQuery)
    }
    const url = `${process.env.baseUrl}/university?${queryParams.toString()}`

    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      },
      cache: 'no-store'
    })

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const data = await response.json()
    return data.items || []
  } catch (error) {
    console.error('Failed to fetch affiliations:', error)
    return []
  }
}

const Body = ({ initialColleges = [], initialPagination = null }) => {
  const router = useRouter()
  const searchParams = useSearchParams()
  const pathname = usePathname()

  // Initial values from URL
  const initialSearch = searchParams.get('q') || ''
  const initialPage = parseInt(searchParams.get('page')) || 1
  const initialDegreeIds =
    searchParams.get('degree_ids')?.split(',').filter(Boolean) || []
  const initialDistrictIds =
    searchParams.get('districts')?.split(',').filter(Boolean) || []
  const initialAffiliationIds =
    searchParams.get('university_ids')?.split(',').filter(Boolean) || []
  const initialType = searchParams.get('type')?.split(',').filter(Boolean) || []

  const [colleges, setColleges] = useState(() =>
    initialColleges.map(mapInitialCollege)
  )
  const [pagination, setPagination] = useState({
    totalPages: initialPagination?.totalPages || 1,
    currentPage: initialPagination?.currentPage || initialPage,
    totalCount: initialPagination?.totalCount || initialColleges.length
  })
  const [isLoading, setIsLoading] = useState(false)
  const [searchQuery, setSearchQuery] = useState(initialSearch)
  const [isSearching, setIsSearching] = useState(false)
  const filterFetchRef = useRef(false)
  const [openFilterKey, setOpenFilterKey] = useState(null)
  const loadedFilterOptionsRef = useRef(new Set())

  // Filter Input States (for search within filters)
  const [filterSearchInputs, setFilterSearchInputs] = useState({
    degree: '',
    district: '',
    affiliation: '',
    instituteType: ''
  })
  const [degrees, setDegrees] = useState([])
  const [districts, setDistricts] = useState([])
  const [affiliations, setAffiliations] = useState([])
  const [isDegreesLoading, setIsDegreesLoading] = useState(false)
  const [isDistrictsLoading, setIsDistrictsLoading] = useState(false)
  const [isAffiliationsLoading, setIsAffiliationsLoading] = useState(false)

  // Selected Filter Values
  const [selectedDegrees, setSelectedDegrees] = useState(initialDegreeIds)
  const [selectedDistricts, setSelectedDistricts] = useState(initialDistrictIds)
  const [selectedAffiliations, setSelectedAffiliations] = useState(
    initialAffiliationIds
  )
  const [selectedTypes, setSelectedTypes] = useState(initialType)

  const user = useSelector((state) => state.user.data)
  const [wishlistCollegeIds, setWishlistCollegeIds] = useState(new Set())

  const loadFilterOptions = useCallback(async (filterKey) => {
    if (
      loadedFilterOptionsRef.current.has(filterKey) ||
      filterKey === 'instituteType'
    ) {
      return
    }

    loadedFilterOptionsRef.current.add(filterKey)

    if (filterKey === 'degree') {
      setIsDegreesLoading(true)
      const data = await fetchDegreesFromAPI()
      setDegrees(data.map((degree) => ({ id: String(degree.id), name: degree.title })))
      setIsDegreesLoading(false)
    } else if (filterKey === 'district') {
      setIsDistrictsLoading(true)
      const data = await fetchDistrictsFromAPI()
      setDistricts(data.map(toDistrictOption))
      setIsDistrictsLoading(false)
    } else if (filterKey === 'affiliation') {
      setIsAffiliationsLoading(true)
      const data = await fetchAffiliationsFromAPI()
      setAffiliations(data.map((university) => ({
        id: String(university.id),
        name: university.fullname
      })))
      setIsAffiliationsLoading(false)
    }
  }, [])

  const handleFilterToggle = (filterKey) => {
    const shouldOpen = openFilterKey !== filterKey
    setOpenFilterKey(shouldOpen ? filterKey : null)
    if (shouldOpen) loadFilterOptions(filterKey)
  }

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

  // Fetch wishlist
  useEffect(() => {
    const fetchWishlist = async () => {
      if (!user?.id) {
        return setWishlistCollegeIds(new Set())
      }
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
        console.error('Error fetching wishlist:', error)
        setWishlistCollegeIds(new Set())
      }
    }
    fetchWishlist()
  }, [user?.id])

  // Sync state on URL change (e.g. Back button)
  useEffect(() => {
    const q = searchParams.get('q') || ''
    const pg = parseInt(searchParams.get('page')) || 1
    const degs =
      searchParams.get('degree_ids')?.split(',').filter(Boolean) || []
    const dists =
      searchParams.get('districts')?.split(',').filter(Boolean) || []
    const affs =
      searchParams.get('university_ids')?.split(',').filter(Boolean) || []
    const t = searchParams.get('type')?.split(',').filter(Boolean) || []

    setSearchQuery(q)
    setPagination((prev) => ({ ...prev, currentPage: pg }))
    setSelectedDegrees(degs)
    setSelectedDistricts(dists)
    setSelectedAffiliations(affs)
    setSelectedTypes(t)
  }, [searchParams])

  // Scroll top on URL change (skip initial mount)
  const didMountRef = useRef(false)
  useEffect(() => {
    if (!didMountRef.current) {
      didMountRef.current = true
      return
    }
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [searchParams])

  // Debounced college search
  const debouncedCollegeSearch = useMemo(
    () =>
      debounce(async (query) => {
        updateURL({ q: query, page: 1 })
      }, 500),
    [updateURL]
  )

  useEffect(() => {
    if (searchQuery !== initialSearch) {
      debouncedCollegeSearch(searchQuery)
      return () => debouncedCollegeSearch.cancel()
    }
  }, [searchQuery, initialSearch, debouncedCollegeSearch])

  // Main Data Fetch
  const hasInitialDataRef = useRef(initialColleges.length > 0)
  useEffect(() => {
    if (filterFetchRef.current) {
      filterFetchRef.current = false
      return
    }

    const q = searchParams.get('q') || ''
    const pg = parseInt(searchParams.get('page')) || 1
    const filters = {
      degree_ids:
        searchParams.get('degree_ids')?.split(',').filter(Boolean) || [],
      districts:
        searchParams.get('districts')?.split(',').filter(Boolean) || [],
      university_ids:
        searchParams.get('university_ids')?.split(',').filter(Boolean) || [],
      type: searchParams.get('type')?.split(',').filter(Boolean) || []
    }
    const hasFilters =
      q ||
      pg !== 1 ||
      filters.degree_ids.length > 0 ||
      filters.districts.length > 0 ||
      filters.university_ids.length > 0 ||
      filters.type.length > 0

    // Skip duplicate initial fetch when server already provided default page data.
    if (hasInitialDataRef.current && !hasFilters) {
      hasInitialDataRef.current = false
      return
    }
    hasInitialDataRef.current = false

    const fetchData = async () => {
      setIsLoading(true)
      if (q) {
        setIsSearching(true)
      }

      try {
        const data = await fetchCollegesFromAPI(pg, filters, q)
        setColleges(data.colleges)
        setPagination(data.pagination)
      } catch (err) {
        setColleges([])
      } finally {
        setIsLoading(false)
        setIsSearching(false)
      }
    }
    fetchData()
  }, [searchParams])

  const handleFilterSearchChange = useCallback(async (field, value) => {
    setFilterSearchInputs((prev) => ({ ...prev, [field]: value }))

    if (field === 'degree') {
      setIsDegreesLoading(true)
      const data = await fetchDegreesFromAPI(value)
      setDegrees(data.map((d) => ({ id: String(d.id), name: d.title })))
      setIsDegreesLoading(false)
    }

    if (field === 'district') {
      setIsDistrictsLoading(true)
      const data = await fetchDistrictsFromAPI(value)
      setDistricts(data.map(toDistrictOption))
      setIsDistrictsLoading(false)
    }

    if (field === 'affiliation') {
      setIsAffiliationsLoading(true)
      const data = await fetchAffiliationsFromAPI(value)
      setAffiliations(data.map((a) => ({ id: String(a.id), name: a.fullname })))
      setIsAffiliationsLoading(false)
    }
  }, [])

  const handleFilterChange = async (filterType, value) => {
    let nextState
    let paramKey

    if (filterType === 'degree') {
      nextState = selectedDegrees.includes(value)
        ? selectedDegrees.filter((v) => v !== value)
        : [...selectedDegrees, value]
      setSelectedDegrees(nextState)
      paramKey = 'degree_ids'
    } else if (filterType === 'district') {
      nextState = selectedDistricts.includes(value)
        ? selectedDistricts.filter((v) => v !== value)
        : [...selectedDistricts, value]
      setSelectedDistricts(nextState)
      paramKey = 'districts'
    } else if (filterType === 'affiliation') {
      nextState = selectedAffiliations.includes(value)
        ? selectedAffiliations.filter((v) => v !== value)
        : [...selectedAffiliations, value]
      setSelectedAffiliations(nextState)
      paramKey = 'university_ids'
    } else if (filterType === 'type') {
      nextState = selectedTypes.includes(value)
        ? selectedTypes.filter((v) => v !== value)
        : [...selectedTypes, value]
      setSelectedTypes(nextState)
      paramKey = 'type'
    }

    // Update URL with all current filters
    updateURL({
      [paramKey]: nextState.join(','),
      page: 1
    })

    filterFetchRef.current = true
    setIsLoading(true)
    if (searchParams.get('q')) setIsSearching(true)

    const q = searchParams.get('q') || ''
    const currentFilters = {
      degree_ids:
        filterType === 'degree'
          ? nextState
          : searchParams.get('degree_ids')?.split(',').filter(Boolean) || [],
      districts:
        filterType === 'district'
          ? nextState
          : searchParams.get('districts')?.split(',').filter(Boolean) || [],
      university_ids:
        filterType === 'affiliation'
          ? nextState
          : searchParams.get('university_ids')?.split(',').filter(Boolean) ||
            [],
      type:
        filterType === 'type'
          ? nextState
          : searchParams.get('type')?.split(',').filter(Boolean) || []
    }

    const data = await fetchCollegesFromAPI(1, currentFilters, q)
    setColleges(data.colleges)
    setPagination(data.pagination)
    setIsLoading(false)
    setIsSearching(false)
  }

  const handlePageChange = (page) => {
    if (page > 0 && page <= pagination.totalPages) {
      updateURL({ page })
    }
  }

  const staticOptions = useMemo(
    () => ({
      instituteType: [
        { id: 'public', name: 'Public' },
        { id: 'private', name: 'Private' }
      ]
    }),
    []
  )

  const instituteTypes = useMemo(
    () =>
      staticOptions.instituteType.filter((t) =>
        t.name
          .toLowerCase()
          .includes(filterSearchInputs.instituteType.toLowerCase())
      ),
    [filterSearchInputs.instituteType, staticOptions.instituteType]
  )

  const clearAllFilters = () => {
    setOpenFilterKey(null)
    debouncedCollegeSearch.cancel()
    filterFetchRef.current = false
    setSearchQuery('')
    setFilterSearchInputs({
      degree: '',
      district: '',
      affiliation: '',
      instituteType: ''
    })
    setSelectedDegrees([])
    setSelectedDistricts([])
    setSelectedAffiliations([])
    setSelectedTypes([])
    updateURL({
      q: '',
      degree_ids: '',
      districts: '',
      university_ids: '',
      type: '',
      page: 1
    })
  }

  const filterGroups = [
    {
      title: 'Degree',
      inputField: 'degree',
      options: degrees,
      selectedValues: selectedDegrees,
      onCheckboxChange: (value) => handleFilterChange('degree', value),
      defaultValue: filterSearchInputs.degree,
      isLoading: isDegreesLoading,
      searchable: true
    },
    {
      title: 'District',
      inputField: 'district',
      options: districts,
      selectedValues: selectedDistricts,
      onCheckboxChange: (value) => handleFilterChange('district', value),
      defaultValue: filterSearchInputs.district,
      isLoading: isDistrictsLoading,
      searchable: true
    },
    {
      title: 'University affiliation',
      inputField: 'affiliation',
      options: affiliations,
      selectedValues: selectedAffiliations,
      onCheckboxChange: (value) => handleFilterChange('affiliation', value),
      defaultValue: filterSearchInputs.affiliation,
      isLoading: isAffiliationsLoading,
      searchable: true
    },
    {
      title: 'Institute type',
      inputField: 'instituteType',
      options: instituteTypes,
      selectedValues: selectedTypes,
      onCheckboxChange: (value) => handleFilterChange('type', value),
      defaultValue: filterSearchInputs.instituteType,
      isLoading: false,
      searchable: false
    }
  ]

  const renderFilterGroups = () =>
    filterGroups.map((group) => (
      <FilterSection
        key={group.inputField}
        {...group}
        onSearchChange={handleFilterSearchChange}
        isOpen={openFilterKey === group.inputField}
        onToggle={() => handleFilterToggle(group.inputField)}
      />
    ))

  const activeFilterOptions = [
    ...selectedDegrees.map((value) => ({
      key: `degree-${value}`,
      label: `Degree · ${degrees.find((item) => item.id === value)?.name || value}`,
      onRemove: () => handleFilterChange('degree', value)
    })),
    ...selectedDistricts.map((value) => ({
      key: `district-${value}`,
      label: `District · ${districts.find((item) => item.id === value)?.name || value}`,
      onRemove: () => handleFilterChange('district', value)
    })),
    ...selectedAffiliations.map((value) => ({
      key: `university-${value}`,
      label: `University · ${affiliations.find((item) => item.id === value)?.name || value}`,
      onRemove: () => handleFilterChange('affiliation', value)
    })),
    ...selectedTypes.map((value) => ({
      key: `type-${value}`,
      label: `Type · ${value}`,
      onRemove: () => handleFilterChange('type', value)
    }))
  ]

  const activeFilterCount = activeFilterOptions.length

  return (
    <div className='u-container mb-20 pb-10 pt-8 md:pb-16 md:pt-12'>
      <header className='rounded-2xl border border-line bg-card shadow-card'>
        <div className='flex flex-col gap-3 px-4 py-3 sm:px-5 md:flex-row md:items-center md:gap-5'>
          <div className='flex shrink-0 items-center gap-3'>
            <h1 className='font-display text-xl font-semibold tracking-tight text-ink sm:text-2xl'>
              Colleges <em className='text-brand'>in Nepal</em>
            </h1>
            <span className='inline-flex shrink-0 items-center gap-1.5 rounded-full bg-brand/10 px-2.5 py-1 text-xs font-semibold text-brand'>
              <Building2 className='h-3.5 w-3.5' aria-hidden />
              {Number(pagination.totalCount || 0).toLocaleString()} colleges
            </span>
          </div>

          <div className='flex min-w-0 flex-1'>
            <div className='group flex min-w-0 flex-1 items-center gap-3 rounded-xl border border-line bg-background px-4 transition focus-within:border-brand focus-within:ring-2 focus-within:ring-brand/15'>
                <Search
                  className='h-5 w-5 shrink-0 text-muted-foreground transition-colors group-focus-within:text-brand'
                  aria-hidden
                />
                <input
                  type='search'
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder='Search by college, city, or district'
                  aria-label='Search colleges by name, city, or district'
                  className='min-w-0 flex-1 bg-transparent py-2.5 text-sm text-ink outline-none placeholder:text-muted-foreground sm:text-base'
                />
                {isSearching ? (
                  <span
                    className='h-5 w-5 shrink-0 animate-spin rounded-full border-2 border-line border-t-brand'
                    aria-label='Searching colleges'
                  />
                ) : searchQuery ? (
                  <button
                    type='button'
                    onClick={() => setSearchQuery('')}
                    className='inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-muted-foreground transition hover:bg-sand hover:text-ink'
                    aria-label='Clear college search'
                  >
                    <X className='h-4 w-4' aria-hidden />
                  </button>
                ) : null}
              </div>
          </div>
        </div>
      </header>

      <div className='mt-5 flex flex-col items-start gap-5 lg:flex-row'>
        <aside
          aria-label='College filters'
          className='w-full shrink-0 rounded-2xl border border-line bg-card p-3 shadow-card lg:sticky lg:top-28 lg:w-[280px]'
        >
          <div className='mb-3 flex items-center justify-between gap-3 rounded-xl bg-sand/70 px-3.5 py-3'>
            <div className='flex items-center gap-2.5'>
              <SlidersHorizontal className='h-4 w-4 text-brand' aria-hidden />
              <div>
                <h2 className='text-sm font-semibold text-ink'>Filters</h2>
                <p className='mt-0.5 text-xs text-muted-foreground'>
                  {activeFilterCount > 0
                    ? `${activeFilterCount} active`
                    : 'Refine the college list'}
                </p>
              </div>
            </div>
            {activeFilterCount > 0 && (
              <button
                type='button'
                onClick={clearAllFilters}
                className='rounded-lg px-2 py-1 text-xs font-semibold text-brand transition-colors hover:bg-brand/10'
              >
                Clear all
              </button>
            )}
          </div>
          <div className='grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1'>
            {renderFilterGroups()}
          </div>
        </aside>

        <section
          className='min-w-0 flex-1'
          aria-labelledby='college-results-title'
        >
          <div className='mb-5 flex flex-wrap items-end justify-between gap-3'>
            <div>
              <p className='eyebrow'>Directory results</p>
              <h2
                id='college-results-title'
                className='mt-2 font-display text-xl font-semibold text-ink sm:text-2xl'
              >
                Colleges to explore
              </h2>
            </div>
            <p
              className='text-sm font-medium text-muted-foreground'
              aria-live='polite'
            >
              {isLoading
                ? 'Updating results…'
                : `${Number(pagination.totalCount || 0).toLocaleString()} colleges found`}
            </p>
          </div>

          {activeFilterOptions.length > 0 && (
            <div className='mb-5 flex flex-wrap items-center gap-2'>
              {activeFilterOptions.map((filter) => (
                <button
                  key={filter.key}
                  type='button'
                  onClick={filter.onRemove}
                  className='inline-flex min-h-9 items-center gap-2 rounded-full border border-brand/20 bg-brand/5 px-3 text-sm font-medium text-brand transition-colors hover:border-brand/40 hover:bg-brand/10'
                  aria-label={`Remove ${filter.label} filter`}
                >
                  <span>{filter.label}</span>
                  <X className='h-3.5 w-3.5' aria-hidden />
                </button>
              ))}
              <button
                type='button'
                onClick={clearAllFilters}
                className='min-h-9 px-2 text-sm font-semibold text-muted-foreground transition-colors hover:text-ink'
              >
                Clear all
              </button>
            </div>
          )}

          {isLoading ? (
            <div className='grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3'>
              {Array.from({ length: 6 }).map((_, index) => (
                <UniversityCardShimmer key={index} />
              ))}
            </div>
          ) : colleges.length > 0 ? (
            <div className='grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3'>
              {colleges.map((college, index) => (
                <CollegeCard
                  key={college.collegeId ?? index}
                  name={college.name}
                  location={college.location}
                  collegeId={college.collegeId}
                  slug={college.slug}
                  collegeImage={college.collegeImage}
                  instituteType={college.instituteType}
                  universityName={college.universityName}
                  logo={college.logo}
                  degrees={college.degrees}
                  universities={college.universities}
                  description={college.description}
                  metaDescription={college.metaDescription}
                  isVerified={college.is_verified}
                  wishlistCollegeIds={wishlistCollegeIds}
                  onWishlistUpdate={setWishlistCollegeIds}
                />
              ))}
            </div>
          ) : (
            <EmptyState
              icon={Building2}
              title='No colleges found'
              description="We couldn't find colleges for this search. Try a different name or location, or clear your filters."
              action={
                searchQuery || activeFilterCount
                  ? {
                      label: 'Clear search and filters',
                      onClick: clearAllFilters
                    }
                  : undefined
              }
            />
          )}

          {pagination.totalPages > 1 && !isLoading && (
            <div className='mt-10 flex justify-center border-t border-line pt-7'>
              <Pagination
                currentPage={pagination.currentPage}
                totalPages={pagination.totalPages}
                onPageChange={handlePageChange}
              />
            </div>
          )}
        </section>
      </div>

    </div>
  )
}

export default Body
