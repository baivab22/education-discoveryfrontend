'use client'

import {
  BookOpen,
  Calendar,
  GraduationCap,
  Search,
  X,
  FileText,
  Landmark,
  Lightbulb,
  PlayCircle,
  Briefcase,
  Scroll,
  PenTool,
  ArrowUpRight
} from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import { useEffect, useState } from 'react'

const EMPTY_RESULTS = {
  events: [],
  blogs: [],
  colleges: [],
  scholarships: [],
  consultancies: [],
  skills: [],
  videos: [],
  degrees: [],
  exams: [],
  materials: [],
  university: []
}

const quickLinks = [
  { href: '/colleges', label: 'Colleges' },
  { href: '/degree', label: 'Degrees' },
  { href: '/scholarship', label: 'Scholarships' },
  { href: '/exams', label: 'Entrance exams' },
  { href: '/events', label: 'Events' },
  { href: '/blogs', label: 'Journal' }
]

const resolveImage = (image) => {
  if (!image) return null
  if (image.startsWith('http')) return encodeURI(image)
  const clean = String(image).replace(/^\/+/, '')
  const uploadsBase = (process.env.mediaUrl || '').replace(/\/+$/, '') // https://api.../uploads
  // Legacy values may already include "uploads/..." or be a bare filename.
  if (clean.startsWith('uploads/')) {
    return `${uploadsBase.replace(/\/uploads$/, '')}/${clean}`
  }
  return `${uploadsBase}/${clean}`
}

const ResultSection = ({ title, items, icon: Icon, path, onClose }) => {
  const [showAll, setShowAll] = useState(false)

  if (!Array.isArray(items) || items.length === 0) return null

  const visibleItems = showAll ? items : items.slice(0, 4)

  return (
    <section className='border-t border-line pt-4 first:border-t-0 first:pt-0'>
      <div className='mb-3 flex items-center justify-between gap-4'>
        <h2 className='flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.1em] text-ink'>
          <Icon className='h-4 w-4 text-brand' aria-hidden />
          {title}
          <span className='font-normal text-muted-foreground'>
            ({items.length})
          </span>
        </h2>
        {items.length > 4 && (
          <button
            type='button'
            onClick={() => setShowAll((value) => !value)}
            className='text-[12px] font-semibold uppercase tracking-[0.08em] text-muted-foreground transition-colors hover:text-brand'
          >
            {showAll ? 'Show less' : 'Show all'}
          </button>
        )}
      </div>

      <ul className='grid gap-x-6 gap-y-1 sm:grid-cols-2'>
        {visibleItems.map((item) => {
          const image = resolveImage(item.image)
          const name = item.name || item.title
          return (
            <li key={item.id || item.slug || name}>
              <Link
                href={`/${path}/${item.slug || ''}`}
                onClick={onClose}
                className='group flex items-center gap-3 border-b border-line/60 py-2.5 transition-colors hover:bg-sand/60'
              >
                <span className='relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden border border-line bg-sand'>
                  {image ? (
                    <Image
                      src={image}
                      alt=''
                      fill
                      sizes='40px'
                      className='object-cover'
                    />
                  ) : (
                    <Icon
                      className='h-4 w-4 text-muted-foreground'
                      aria-hidden
                    />
                  )}
                </span>
                <span className='min-w-0 flex-1 truncate text-[13px] font-medium text-ink/90 transition-colors group-hover:text-brand'>
                  {name}
                </span>
                <ArrowUpRight
                  className='h-3.5 w-3.5 shrink-0 text-muted-foreground/60 transition-colors group-hover:text-brand'
                  aria-hidden
                />
              </Link>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

const SearchBox = ({ onClose, initialQuery = '' }) => {
  const [popularSearches, setPopularSearches] = useState([])
  const [searchTag, setSearchTag] = useState(initialQuery)
  const [searchResults, setSearchResults] = useState(EMPTY_RESULTS)
  const [isLoading, setIsLoading] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768)
    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  useEffect(() => {
    const handleEsc = (event) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleEsc)
    return () => window.removeEventListener('keydown', handleEsc)
  }, [onClose])

  useEffect(() => {
    const fetchPopularSearches = async () => {
      try {
        const response = await fetch(`${process.env.baseUrl}/popular-searches`)
        if (response.ok) {
          const data = await response.json()
          if (Array.isArray(data.data)) setPopularSearches(data.data)
        }
      } catch (error) {
        console.error('Error fetching popular searches:', error)
      }
    }
    fetchPopularSearches()
  }, [])

  const fetchSearchResults = async (query) => {
    setIsLoading(true)
    try {
      const response = await fetch(
        `${process.env.baseUrl}/search?q=${encodeURIComponent(query)}`
      )
      if (response.ok) {
        const data = await response.json()
        setSearchResults({
          blogs: Array.isArray(data.blogs) ? data.blogs : [],
          events: Array.isArray(data.events) ? data.events : [],
          colleges: Array.isArray(data.colleges) ? data.colleges : [],
          scholarships: Array.isArray(data.scholarships)
            ? data.scholarships
            : [],
          consultancies: Array.isArray(data.consultancies)
            ? data.consultancies
            : [],
          skills: Array.isArray(data.skills) ? data.skills : [],
          videos: Array.isArray(data.videos) ? data.videos : [],
          degrees: Array.isArray(data.degrees) ? data.degrees : [],
          exams: Array.isArray(data.exams) ? data.exams : [],
          materials: Array.isArray(data.materials) ? data.materials : [],
          university: Array.isArray(data.university) ? data.university : []
        })
      }
    } catch (error) {
      console.error('Search error:', error)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      if (searchTag.trim() !== '') fetchSearchResults(searchTag)
      else setSearchResults(EMPTY_RESULTS)
    }, 450)
    return () => clearTimeout(delayDebounceFn)
  }, [searchTag])

  const hasResults = Object.values(searchResults).some(
    (items) => items.length > 0
  )

  return (
    <div
      role='dialog'
      aria-modal='true'
      aria-label='Search CollegePaila'
      className='flex h-[100dvh] flex-col overflow-hidden bg-background sm:h-auto sm:max-h-[82vh] sm:rounded-[1.75rem] sm:border sm:border-line sm:shadow-panel'
    >
      <div className='flex items-center gap-3 border-b border-line bg-card/70 px-4 sm:px-6'>
        <span className='inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sand text-brand'>
          <Search className='h-[18px] w-[18px]' aria-hidden />
        </span>
        <input
          type='text'
          placeholder={
            isMobile
              ? 'Search colleges, courses...'
              : 'Search colleges, degrees, scholarships, exams...'
          }
          value={searchTag}
          onChange={(event) => setSearchTag(event.target.value)}
          className='h-16 w-full bg-transparent text-[15px] text-ink placeholder:text-muted-foreground focus:outline-none sm:h-[72px] sm:text-base'
          autoFocus
          aria-label='Search query'
        />
        {isLoading && (
          <span
            className='h-4 w-4 shrink-0 animate-spin rounded-full border-2 border-line border-t-brand'
            aria-label='Searching'
          />
        )}
        {searchTag.trim() && !isLoading && (
          <button
            type='button'
            onClick={() => setSearchTag('')}
            className='inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-sand hover:text-ink'
            aria-label='Clear search'
          >
            <X className='h-4 w-4' />
          </button>
        )}
        <span className='hidden h-7 w-px bg-line sm:block' aria-hidden />
        <button
          type='button'
          onClick={onClose}
          className='hidden h-9 items-center rounded-lg border border-line bg-card px-2.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground transition-colors hover:border-brand/30 hover:text-brand sm:inline-flex'
        >
          Esc
        </button>
        <button
          type='button'
          onClick={onClose}
          className='inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-ink sm:hidden'
          aria-label='Close search'
        >
          <X className='h-5 w-5' />
        </button>
      </div>

      <div className='flex-1 overflow-y-auto px-4 py-5 sm:px-6 sm:py-6'>
        {!searchTag.trim() ? (
          <div className='grid gap-8 md:grid-cols-[1fr_240px]'>
            <div>
              <p className='eyebrow mb-4'>Popular searches</p>
              <div className='flex flex-wrap gap-2'>
                {popularSearches.map((search) => (
                  <button
                    key={search}
                    type='button'
                    onClick={() => setSearchTag(search)}
                    className='border border-line bg-card px-3 py-1.5 text-[12px] font-medium text-ink/80 transition-colors hover:border-brand hover:text-brand'
                  >
                    {search}
                  </button>
                ))}
                {popularSearches.length === 0 && (
                  <p className='text-[13px] text-muted-foreground'>
                    Start typing to see results across every section.
                  </p>
                )}
              </div>

              <div className='mt-8 md:hidden'>
                <p className='eyebrow mb-4'>Browse</p>
                <div className='grid grid-cols-2 gap-x-4'>
                  {quickLinks.map(({ href, label }) => (
                    <Link
                      key={href}
                      href={href}
                      onClick={onClose}
                      className='flex items-center justify-between border-b border-line py-2.5 text-[13px] font-medium text-ink'
                    >
                      {label}
                      <ArrowUpRight
                        className='h-3.5 w-3.5 text-muted-foreground'
                        aria-hidden
                      />
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className='hidden border-l border-line pl-6 md:block'>
              <p className='eyebrow mb-4'>Browse</p>
              <ul>
                {quickLinks.map(({ href, label }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      onClick={onClose}
                      className='group flex items-center justify-between border-b border-line/70 py-2.5 text-[13px] font-medium text-ink/80 transition-colors hover:text-brand'
                    >
                      {label}
                      <ArrowUpRight
                        className='h-3.5 w-3.5 text-muted-foreground/60 transition-colors group-hover:text-brand'
                        aria-hidden
                      />
                    </Link>
                  </li>
                ))}
              </ul>
              <p className='mt-6 text-[11px] leading-relaxed text-muted-foreground'>
                Tip: search by institution, course, location or exam name.
              </p>
            </div>
          </div>
        ) : (
          <div className='space-y-5'>
            {!isLoading && !hasResults ? (
              <div className='py-16 text-center'>
                <div className='mx-auto mb-4 flex h-12 w-12 items-center justify-center border border-line bg-card'>
                  <Search
                    className='h-5 w-5 text-muted-foreground'
                    aria-hidden
                  />
                </div>
                <h3 className='font-serif text-2xl text-ink'>
                  No matches found
                </h3>
                <p className='mt-1 text-[13px] text-muted-foreground'>
                  Nothing matched “{searchTag}”. Try a shorter or different
                  term.
                </p>
                <button
                  type='button'
                  onClick={() => setSearchTag('')}
                  className='btn btn-outline mt-5'
                >
                  Clear search
                </button>
              </div>
            ) : (
              <>
                <ResultSection
                  title='Colleges'
                  items={searchResults.colleges}
                  icon={GraduationCap}
                  path='colleges'
                  onClose={onClose}
                />
                <ResultSection
                  title='Universities'
                  items={searchResults.university}
                  icon={Landmark}
                  path='universities'
                  onClose={onClose}
                />
                <ResultSection
                  title='Degrees'
                  items={searchResults.degrees}
                  icon={Scroll}
                  path='degree'
                  onClose={onClose}
                />
                <ResultSection
                  title='Scholarships'
                  items={searchResults.scholarships}
                  icon={GraduationCap}
                  path='scholarship'
                  onClose={onClose}
                />
                <ResultSection
                  title='Entrance exams'
                  items={searchResults.exams}
                  icon={PenTool}
                  path='exams'
                  onClose={onClose}
                />
                <ResultSection
                  title='Events'
                  items={searchResults.events}
                  icon={Calendar}
                  path='events'
                  onClose={onClose}
                />
                <ResultSection
                  title='Consultancies'
                  items={searchResults.consultancies}
                  icon={Briefcase}
                  path='consultancy'
                  onClose={onClose}
                />
                <ResultSection
                  title='Short-term courses'
                  items={searchResults.skills}
                  icon={Lightbulb}
                  path='short-term-courses'
                  onClose={onClose}
                />
                <ResultSection
                  title='Videos'
                  items={searchResults.videos}
                  icon={PlayCircle}
                  path='watch'
                  onClose={onClose}
                />
                <ResultSection
                  title='Materials'
                  items={searchResults.materials}
                  icon={FileText}
                  path='materials'
                  onClose={onClose}
                />
                <ResultSection
                  title='Journal'
                  items={searchResults.blogs}
                  icon={BookOpen}
                  path='blogs'
                  onClose={onClose}
                />
              </>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default SearchBox
