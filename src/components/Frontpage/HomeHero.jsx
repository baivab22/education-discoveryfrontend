'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BriefcaseBusiness,
  Building2,
  CalendarCheck,
  ChevronDown,
  GraduationCap,
  MapPin,
  Search,
  Sparkles,
  Star
} from 'lucide-react'

const levels = [
  'Any level',
  "School & +2",
  "Bachelor's",
  "Master's",
  'Short course'
]

const locations = [
  'All Nepal',
  'Kathmandu',
  'Lalitpur',
  'Bhaktapur',
  'Pokhara',
  'Chitwan',
  'Biratnagar',
  'Butwal'
]

const popularSearches = [
  { label: 'MBBS', query: 'MBBS' },
  { label: 'BBA', query: 'BBA' },
  { label: 'BSc CSIT', query: 'BSc CSIT' },
  { label: 'Nursing', query: 'Nursing' },
  { label: 'BBS', query: 'BBS' }
]

const trending = [
  { label: 'MBBS', detail: '120+ colleges', icon: GraduationCap },
  { label: 'BBA', detail: '210+ colleges', icon: BriefcaseBusiness },
  { label: 'BSc CSIT', detail: '160+ colleges', icon: Building2 }
]

const stats = [
  { value: '1,000+', label: 'Colleges & schools' },
  { value: '500+', label: 'Programs mapped' },
  { value: '77', label: 'Districts covered' }
]

const openSearch = (query = '') => {
  if (typeof window === 'undefined') return
  window.dispatchEvent(new CustomEvent('openSearch', { detail: { query } }))
}

const HomeHero = () => {
  const [query, setQuery] = useState('')
  const [level, setLevel] = useState('Any level')
  const [location, setLocation] = useState('All Nepal')

  const handleSubmit = (event) => {
    event.preventDefault()
    const parts = [query.trim()]
    if (level !== 'Any level') parts.push(`in ${level}`)
    if (location !== 'All Nepal') parts.push(`in ${location}`)
    openSearch(parts.filter(Boolean).join(' ').trim() || '')
  }

  return (
    <section className='relative overflow-hidden'>
      <div
        aria-hidden
        className='pointer-events-none absolute inset-0 bg-warm-aura'
      />
      <div
        aria-hidden
        className='pointer-events-none absolute inset-x-0 top-0 h-[480px] bg-grid [mask-image:linear-gradient(to_bottom,black,transparent)] opacity-40'
      />

      <div className='u-container relative pb-10 pt-9 md:pb-14 md:pt-14'>
        <div className='grid items-start gap-10 lg:grid-cols-[minmax(0,1.12fr)_minmax(340px,0.88fr)] lg:gap-14'>
          <div className='animate-fade-up'>
            <div className='inline-flex flex-wrap items-center gap-2'>
              <span className='pill pill-solid'>
                <Sparkles className='h-3.5 w-3.5' aria-hidden />
                Nepal&apos;s education directory
              </span>
              <span className='inline-flex items-center gap-1.5 rounded-full border border-line bg-card px-2.5 py-1 text-[12px] font-semibold text-ink/70'>
                <span className='relative flex h-2 w-2'>
                  <span className='absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-clay/60' />
                  <span className='relative inline-flex h-2 w-2 rounded-full bg-clay' />
                </span>
                2026 admissions open
              </span>
            </div>

            <h1 className='display-title mt-5 text-[clamp(2.6rem,6.2vw,4.9rem)]'>
              Find the{' '}
              <span className='relative whitespace-nowrap text-brand'>
                right college
                <svg
                  aria-hidden
                  viewBox='0 0 300 16'
                  className='absolute -bottom-2 left-0 h-3 w-full text-marigold/70'
                  fill='none'
                >
                  <path
                    d='M3 11C70 4 160 3 297 8'
                    stroke='currentColor'
                    strokeWidth='4'
                    strokeLinecap='round'
                  />
                </svg>
              </span>
              . Build the future you want.
            </h1>

            <p className='lede mt-6 max-w-xl'>
              Search colleges and courses across Nepal, compare programs side by
              side, and keep track of admissions, exams, and scholarships — all in
              one calm, clear place.
            </p>

            {/* Search panel */}
            <form
              onSubmit={handleSubmit}
              role='search'
              aria-label='Find a college or course'
              className='mt-7 rounded-[1.5rem] border border-line bg-card/95 p-3 shadow-lift backdrop-blur sm:p-4'
            >
              <div className='grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-[minmax(0,1.5fr)_minmax(140px,0.8fr)_minmax(140px,0.8fr)_auto]'>
                <label className='col-span-2 flex min-h-[60px] items-center gap-3 rounded-xl border border-line/70 bg-background px-4 transition-colors focus-within:border-brand/50 focus-within:ring-2 focus-within:ring-brand/10 lg:col-span-1'>
                  <Search className='h-[18px] w-[18px] shrink-0 text-brand' aria-hidden />
                  <span className='min-w-0 flex-1'>
                    <span className='block text-[10.5px] font-bold uppercase tracking-[0.12em] text-muted-foreground'>
                      College, course, or subject
                    </span>
                    <input
                      type='search'
                      name='query'
                      autoComplete='off'
                      value={query}
                      onChange={(event) => setQuery(event.target.value)}
                      placeholder='Try “BSc CSIT in Kathmandu”'
                      aria-label='Search subject, course, or college'
                      className='w-full bg-transparent text-[15px] font-medium text-ink outline-none placeholder:text-muted-foreground/75'
                    />
                  </span>
                </label>

                <label className='relative flex min-h-[54px] items-center gap-2 rounded-xl border border-line/70 bg-background px-3 transition-colors focus-within:border-brand/50 focus-within:ring-2 focus-within:ring-brand/10 sm:px-3.5'>
                  <GraduationCap className='h-[18px] w-[18px] shrink-0 text-brand' aria-hidden />
                  <span className='min-w-0 flex-1'>
                    <span className='block text-[10.5px] font-bold uppercase tracking-[0.12em] text-muted-foreground'>
                      Level
                    </span>
                    <select
                      value={level}
                      onChange={(event) => setLevel(event.target.value)}
                      aria-label='Study level'
                      className='w-full appearance-none bg-transparent pr-5 text-[14px] font-medium text-ink outline-none'
                    >
                      {levels.map((item) => (
                        <option key={item}>{item}</option>
                      ))}
                    </select>
                  </span>
                  <ChevronDown
                    className='pointer-events-none absolute right-3 h-4 w-4 text-muted-foreground'
                    aria-hidden
                  />
                </label>

                <label className='relative flex min-h-[54px] items-center gap-2 rounded-xl border border-line/70 bg-background px-3 transition-colors focus-within:border-brand/50 focus-within:ring-2 focus-within:ring-brand/10 sm:px-3.5'>
                  <MapPin className='h-[18px] w-[18px] shrink-0 text-brand' aria-hidden />
                  <span className='min-w-0 flex-1'>
                    <span className='block text-[10.5px] font-bold uppercase tracking-[0.12em] text-muted-foreground'>
                      Location
                    </span>
                    <select
                      value={location}
                      onChange={(event) => setLocation(event.target.value)}
                      aria-label='Preferred location'
                      className='w-full appearance-none bg-transparent pr-5 text-[14px] font-medium text-ink outline-none'
                    >
                      {locations.map((item) => (
                        <option key={item}>{item}</option>
                      ))}
                    </select>
                  </span>
                  <ChevronDown
                    className='pointer-events-none absolute right-3 h-4 w-4 text-muted-foreground'
                    aria-hidden
                  />
                </label>

                <button
                  type='submit'
                  className='btn btn-primary col-span-2 min-h-[54px] w-full rounded-xl px-6 lg:col-span-1 lg:w-auto'
                >
                  Search
                  <ArrowRight className='h-4 w-4' aria-hidden />
                </button>
              </div>

              <div className='mt-3.5 flex flex-wrap items-center gap-2 px-1 pb-0.5'>
                <span className='mr-0.5 text-[12px] font-semibold text-muted-foreground'>
                  Popular searches
                </span>
                {popularSearches.map((item) => (
                  <button
                    key={item.label}
                    type='button'
                    onClick={() => openSearch(item.query)}
                    className='inline-flex min-h-9 items-center rounded-full border border-line bg-background px-3.5 text-[12.5px] font-semibold text-ink/75 transition-colors hover:border-brand/35 hover:bg-sand hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand'
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </form>

            <div className='mt-7 flex flex-wrap items-center gap-x-8 gap-y-4'>
              {stats.map((stat, index) => (
                <div
                  key={stat.label}
                  className={`flex items-baseline gap-2 ${
                    index > 0 ? 'sm:border-l sm:border-line sm:pl-8' : ''
                  }`}
                >
                  <span className='font-display text-2xl font-semibold tracking-tight text-ink'>
                    {stat.value}
                  </span>
                  <span className='text-[13px] font-medium text-muted-foreground'>
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>

            <div className='mt-6 flex flex-wrap items-center gap-3 text-[13px] text-muted-foreground'>
              <span className='flex -space-x-2'>
                {['TU', 'KU', 'PU', 'BU'].map((initial, index) => (
                  <span
                    key={initial}
                    className={`inline-flex h-8 w-8 items-center justify-center rounded-full border-2 border-background text-[10px] font-bold text-paper ${
                      ['bg-brand', 'bg-teal', 'bg-clay', 'bg-ochre'][index]
                    }`}
                  >
                    {initial}
                  </span>
                ))}
              </span>
              <span className='inline-flex items-center gap-1 font-semibold text-ink'>
                <Star className='h-3.5 w-3.5 fill-marigold text-marigold' aria-hidden />
                4.8/5
              </span>
              <span>from students across Nepal</span>
            </div>
          </div>

          {/* Hero visual */}
          <div className='relative hidden animate-fade-up lg:block'>
            <div className='panel-dark relative overflow-hidden rounded-[2rem] p-6 shadow-panel'>
              <div
                aria-hidden
                className='pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full border border-white/10'
              />
              <div
                aria-hidden
                className='pointer-events-none absolute -right-8 -top-10 h-40 w-40 rounded-full border border-white/10'
              />

              <div className='relative flex items-center justify-between'>
                <div>
                  <p className='text-[11px] font-bold uppercase tracking-[0.14em] text-marigold'>
                    Trending this week
                  </p>
                  <h2 className='mt-1.5 font-display text-2xl font-semibold text-paper'>
                    What students search
                  </h2>
                </div>
                <span className='inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-marigold'>
                  <Sparkles className='h-5 w-5' aria-hidden />
                </span>
              </div>

              <ul className='relative mt-5 space-y-2'>
                {trending.map((item, index) => {
                  const Icon = item.icon
                  return (
                    <li key={item.label}>
                      <button
                        type='button'
                        onClick={() => openSearch(item.label)}
                        className='group flex w-full items-center gap-3 rounded-xl border border-white/8 bg-white/5 px-3.5 py-3 text-left transition-colors hover:border-white/20 hover:bg-white/10'
                      >
                        <span className='inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-paper'>
                          <Icon className='h-4 w-4' aria-hidden />
                        </span>
                        <span className='min-w-0 flex-1'>
                          <span className='block text-[14px] font-semibold text-paper'>
                            {item.label}
                          </span>
                          <span className='block text-[11.5px] text-paper/60'>
                            {item.detail}
                          </span>
                        </span>
                        <span className='text-[11px] font-semibold text-paper/40'>
                          0{index + 1}
                        </span>
                        <ArrowUpRight
                          className='h-4 w-4 text-paper/50 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-marigold'
                          aria-hidden
                        />
                      </button>
                    </li>
                  )
                })}
              </ul>

              <div className='relative mt-5 flex items-center justify-between border-t border-white/10 pt-4'>
                <Link
                  href='/top-colleges'
                  className='inline-flex items-center gap-2 text-[13px] font-semibold text-paper transition-colors hover:text-marigold'
                >
                  See the 2026 rankings
                  <ArrowRight className='h-4 w-4' aria-hidden />
                </Link>
                <span className='text-[11px] text-paper/50'>Updated weekly</span>
              </div>
            </div>

            <div className='absolute -bottom-6 -left-7 w-[230px] animate-float rounded-2xl border border-line bg-card p-4 shadow-lift motion-reduce:animate-none'>
              <div className='flex items-center gap-2.5'>
                <span className='inline-flex h-9 w-9 items-center justify-center rounded-xl bg-brand/10 text-brand'>
                  <BadgeCheck className='h-5 w-5' aria-hidden />
                </span>
                <div>
                  <p className='text-[12px] font-bold text-ink'>Verified profiles</p>
                  <p className='text-[11px] text-muted-foreground'>
                    College details checked
                  </p>
                </div>
              </div>
              <div className='mt-3 h-1.5 overflow-hidden rounded-full bg-sand'>
                <div className='h-full w-[86%] rounded-full bg-brand' />
              </div>
            </div>

            <div className='absolute -right-3 -top-5 flex items-center gap-2 rounded-xl border border-line bg-card px-3 py-2 shadow-card'>
              <span className='inline-flex h-8 w-8 items-center justify-center rounded-lg bg-marigold/20 text-ochre'>
                <CalendarCheck className='h-4 w-4' aria-hidden />
              </span>
              <div>
                <p className='text-[10.5px] font-bold uppercase tracking-wide text-muted-foreground'>
                  Open now
                </p>
                <p className='text-[12px] font-semibold text-ink'>Admissions 2026</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HomeHero
