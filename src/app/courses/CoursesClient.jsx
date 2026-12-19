'use client'
import React, { useEffect, useState, useCallback, useRef } from 'react'
import { Search } from 'lucide-react'
import { fetchCourses } from './actions' // Make sure this points to the updated version of fetchCourses
import { getAllFaculty } from '../(dashboard)/dashboard/faculty/action'
import Navbar from '../../components/Frontpage/Navbar'
import Footer from '../../components/Frontpage/Footer'
import Header from '../../components/Frontpage/Header'
import Shimmer from '../../ui/molecules/Shimmer'
import EmptyState from '@/ui/shadcn/EmptyState'

import { getBanners } from '../action'
import AdLayout from '../../components/Frontpage/AdLayout'
import Link from 'next/link'
import Pagination from '@/ui/molecules/common/Pagination'

const CoursePage = ({ initialData }) => {
  const [courses, setCourses] = useState(
    Array.isArray(initialData?.items) ? initialData.items : []
  )
  const [banner, setBanner] = useState([])
  const [loading, setLoading] = useState(!initialData)
  const [filters, setFilters] = useState({
    credits: { min: '', max: '' },
    duration: { min: '', max: '' },
    faculty: ''
  })
  const [storeFaculties, setStoreFaculties] = useState([])
  const [showFaculties, setShowFaculties] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [debouncedSearch, setDebouncedSearch] = useState('')

  //for pagination
  const [pagination, setPagination] = useState({
    totalPages: 1,
    currentPage: 1,
    totalCount: 0,
    ...initialData?.pagination
  })

  const topRef = useRef(null)
  const skipInitialFilterFetch = useRef(Boolean(initialData))
  const skipInitialPageFetch = useRef(true)

  const fetchCoursesData = async (page) => {
    setLoading(true)

    try {
      const credits =
        filters.credits?.min && filters.credits?.max
          ? `${filters.credits.min}-${filters.credits.max}`
          : ''

      const duration =
        filters.duration?.min && filters.duration?.max
          ? `${filters.duration.min}-${filters.duration.max}`
          : ''

      const faculty = filters.faculty || ''

      const response = await fetchCourses(
        credits,
        duration,
        faculty,
        page,
        debouncedSearch
      )

      setCourses(response.items)
      setPagination(response.pagination)
    } catch (error) {
      console.error('Error:', error)
    } finally {
      setLoading(false)
    }
  }

  // for faaculties fetching
  const fetchFaculties = async () => {
    try {
      const response = await getAllFaculty(1)
      setStoreFaculties(response?.items)
    } catch (err) {}
  }

  useEffect(() => {
    if (skipInitialFilterFetch.current) {
      skipInitialFilterFetch.current = false
      return
    }

    fetchCoursesData(1)
  }, [filters, debouncedSearch])

  useEffect(() => {
    if (skipInitialPageFetch.current) {
      skipInitialPageFetch.current = false
      return
    }

    fetchCoursesData(pagination.currentPage)
  }, [pagination.currentPage])

  useEffect(() => {
    fetchBanner()
  }, [])

  //for faculty
  useEffect(() => {
    fetchFaculties()
  }, [])

  const fetchBanner = async () => {
    try {
      const response = await getBanners()
      setBanner(response.items)
    } catch (error) {}
  }

  const handleFilterChange = (e) => {
    const { name, value } = e.target
    const [type, key] = name.split('.')
    setFilters((prevFilters) => ({
      ...prevFilters,
      [type]: { ...prevFilters[type], [key]: value }
    }))
  }

  const handlePageChange = (page) => {
    if (page > 0 && page <= pagination.totalPages) {
      setPagination((prev) => ({ ...prev, currentPage: page }))
    }
  }

  //useEffect after page change
  const isFirstRender = useRef(true)

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }

    if (!topRef.current) return

    const y = topRef.current.getBoundingClientRect().top + window.scrollY - 200

    window.scrollTo({ top: y, behavior: 'smooth' })
  }, [pagination.currentPage, filters, debouncedSearch])

  //for search
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(searchTerm)
    }, 500)

    return () => clearTimeout(handler)
  }, [searchTerm])

  // reset filters and search
  const reset = () => {
    setFilters({
      credits: { min: '', max: '' },
      duration: { min: '', max: '' },
      faculty: ''
    })
    setSearchTerm('')
    setDebouncedSearch('')
  }
  return (
    <>
      <Header />
      <Navbar />
      <AdLayout banners={banner} size='medium' number={3} />

      <div className='u-container pb-20 pt-8 md:pt-12'>
        <div className='border-b border-line pb-8'>
          <p className='eyebrow'>Courses</p>
          <div className='mt-3 flex flex-wrap items-baseline gap-3'>
            <h1 className='display-title text-[38px] md:text-[52px]'>
              Courses <em className='text-brand'>in Nepal</em>
            </h1>
          </div>
          <p className='mt-4 max-w-xl text-[13.5px] leading-relaxed text-muted-foreground'>
            Search courses by subject, faculty, credits and duration. Compare
            study options offered by colleges and universities across Nepal.
          </p>

          <div className='group relative mt-6 flex w-full max-w-xl items-center border border-line bg-card px-4 transition-colors focus-within:border-brand'>
            <Search
              className='h-[18px] w-[18px] text-muted-foreground transition-colors group-focus-within:text-brand'
              aria-hidden
            />
            <input
              type='text'
              placeholder='Search courses…'
              onChange={(e) => setSearchTerm(e.target.value)}
              value={searchTerm}
              className='w-full bg-transparent px-3 py-3.5 text-[14px] font-medium text-ink outline-none placeholder:text-muted-foreground/70'
            />
          </div>
        </div>

        <div className='flex flex-col gap-10 pt-8 lg:flex-row lg:gap-12'>
          {/* Sidebar with Filters */}
          <div className='sidebar-scrollbar w-full shrink-0 self-start space-y-6 lg:sticky lg:top-32 lg:w-[260px]'>
            <div className='flex items-center justify-between'>
              <span className='text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground'>
                Filters
              </span>
              <button
                className='text-[10px] font-semibold uppercase tracking-[0.12em] text-brand transition-colors hover:text-brand-dark'
                onClick={reset}
              >
                Reset
              </button>
            </div>

            {/* faculty filter */}
            <div className='relative border-b border-line pb-5'>
              <h3 className='mb-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-ink'>
                Faculty
              </h3>
              <div
                className='flex cursor-pointer items-center justify-between border border-line bg-card px-3 py-2 text-[12.5px] font-medium text-ink'
                onClick={() => setShowFaculties(!showFaculties)}
              >
                <span
                  className={
                    filters.faculty === '' ? 'text-muted-foreground' : ''
                  }
                >
                  {filters.faculty == '' ? 'All faculties' : filters.faculty}
                </span>
                <span className='text-muted-foreground' aria-hidden>
                  ▾
                </span>
              </div>

              {showFaculties && (
                <div className='thin-scrollbar absolute top-[112%] z-20 h-44 w-full overflow-y-auto border border-line bg-paper shadow-panel'>
                  {storeFaculties.map((item, index) => {
                    return (
                      <div
                        key={index}
                        onClick={() => {
                          setFilters((prev) => ({
                            ...prev,
                            faculty: item.title
                          }))
                          setShowFaculties(false)
                        }}
                        className='w-full cursor-pointer border-b border-line/60 px-3 py-2.5 text-[12.5px] text-ink/80 transition-colors last:border-0 hover:bg-sand hover:text-ink'
                      >
                        {item?.title}
                      </div>
                    )
                  })}
                </div>
              )}
            </div>

            {/* credits filter */}
            <div className='border-b border-line pb-5'>
              <h3 className='mb-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-ink'>
                Credits
              </h3>
              <div className='flex gap-2'>
                <input
                  type='number'
                  name='credits.min'
                  value={filters.credits.min}
                  onChange={handleFilterChange}
                  placeholder='Min'
                  className='w-1/2 border border-line bg-card px-3 py-2 text-[12.5px] text-ink outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-brand'
                />
                <input
                  type='number'
                  name='credits.max'
                  value={filters.credits.max}
                  onChange={handleFilterChange}
                  placeholder='Max'
                  className='w-1/2 border border-line bg-card px-3 py-2 text-[12.5px] text-ink outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-brand'
                />
              </div>
            </div>

            {/* Duration Filter (Range) */}
            <div className='border-b border-line pb-5'>
              <h3 className='mb-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-ink'>
                Duration (months)
              </h3>
              <div className='flex gap-2'>
                <input
                  type='number'
                  name='duration.min'
                  value={filters.duration.min}
                  onChange={handleFilterChange}
                  placeholder='Min'
                  className='w-1/2 border border-line bg-card px-3 py-2 text-[12.5px] text-ink outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-brand'
                />
                <input
                  type='number'
                  name='duration.max'
                  value={filters.duration.max}
                  onChange={handleFilterChange}
                  placeholder='Max'
                  className='w-1/2 border border-line bg-card px-3 py-2 text-[12.5px] text-ink outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-brand'
                />
              </div>
            </div>
          </div>

          <div className='flex-1' ref={topRef}>
            {loading ? (
              <div className='grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3'>
                {Array(6)
                  .fill('')
                  .map((_, index) => (
                    <div
                      key={index}
                      className='flex flex-col gap-4 border border-line bg-card p-5'
                    >
                      <div className='flex h-12 w-12 items-center justify-center border border-line bg-sand'>
                        <Shimmer width='30px' height='30px' />
                      </div>
                      <div className='flex w-full flex-col gap-4'>
                        <Shimmer width='80%' height='20px' />
                        <Shimmer width='60%' height='18px' />
                        <Shimmer width='90%' height='15px' />
                        <div className='flex gap-2'>
                          <Shimmer width='40%' height='15px' />
                          <Shimmer width='40%' height='15px' />
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            ) : courses.length > 0 ? (
              <div className='grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3'>
                {courses.map((course, index) => {
                  const description =
                    typeof course.description === 'string'
                      ? course.description
                      : ''

                  return (
                    <article
                      key={index}
                      className='flex h-full flex-col overflow-hidden border border-line bg-card p-5 transition-all duration-300 hover:border-ink/30 hover:shadow-card'
                    >
                      <h3 className='mb-2 line-clamp-2 font-serif text-[18px] leading-[1.25] tracking-[-0.01em] text-ink'>
                        {course.title}
                      </h3>
                      <p className='mb-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground'>
                        Code <span className='text-brand'>{course.code}</span>
                      </p>
                      <p
                        className='mb-4 line-clamp-3 text-[12.5px] leading-relaxed text-muted-foreground'
                        dangerouslySetInnerHTML={{
                          __html:
                            description.length > 140
                              ? description.slice(0, 140) + '...'
                              : description
                        }}
                      ></p>
                      <div className='mt-auto grid grid-cols-2 gap-4 border-t border-line pt-4'>
                        <div className='flex flex-col'>
                          <span className='text-[8.5px] font-semibold uppercase tracking-[0.12em] text-muted-foreground'>
                            Credits
                          </span>
                          <span className='text-[12px] font-semibold text-ink/80'>
                            {course.credits}
                          </span>
                        </div>
                        <div className='flex flex-col'>
                          <span className='text-[8.5px] font-semibold uppercase tracking-[0.12em] text-muted-foreground'>
                            Duration
                          </span>
                          <span className='text-[12px] font-semibold text-ink/80'>
                            {course.duration} months
                          </span>
                        </div>
                      </div>

                      <Link
                        href={`/degree/single-subject/${course?.slug}`}
                        className='btn btn-ghost mt-4 h-9 w-full text-[10px]'
                      >
                        View details
                      </Link>
                    </article>
                  )
                })}
              </div>
            ) : (
              <EmptyState
                icon={Search}
                title='No courses found'
                description='No courses match the selected filters. Try clearing them to see more.'
                action={{ label: 'Reset filters', onClick: reset }}
              />
            )}

            {/* pagination */}
            {pagination.totalPages > 1 && (
              <div className='mt-14 flex justify-center border-t border-line pt-8'>
                <Pagination
                  pagination={pagination}
                  onPageChange={handlePageChange}
                />
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </>
  )
}

export default CoursePage
