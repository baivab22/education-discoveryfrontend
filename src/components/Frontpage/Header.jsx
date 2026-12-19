'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import {
  ArrowUpRight,
  ChevronDown,
  Heart,
  Menu,
  Phone,
  Search,
  Sparkles
} from 'lucide-react'
import SearchBox from './SearchBox'
import Usericon from './Usericon'
import {
  isNavActive,
  megaGroups,
  primaryNav
} from '@/components/layout/nav-config'

const ribbonMessages = [
  'Admissions open for the 2026 intake',
  'Compare 1,000+ colleges across all seven provinces',
  'Scholarship deadlines and entrance exam dates, updated weekly'
]

const Header = () => {
  const pathname = usePathname()
  const [showSearch, setShowSearch] = useState(false)
  const [initialQuery, setInitialQuery] = useState('')
  const [moreOpen, setMoreOpen] = useState(false)
  const moreRef = useRef(null)

  useEffect(() => {
    const openSearch = (event) => {
      setInitialQuery(event?.detail?.query || '')
      setShowSearch(true)
    }
    const openFromKeyboard = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setInitialQuery('')
        setShowSearch(true)
      }
    }
    window.addEventListener('openSearch', openSearch)
    window.addEventListener('keydown', openFromKeyboard)
    return () => {
      window.removeEventListener('openSearch', openSearch)
      window.removeEventListener('keydown', openFromKeyboard)
    }
  }, [])

  useEffect(() => {
    if (!showSearch) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [showSearch])

  useEffect(() => {
    setMoreOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!moreOpen) return
    const onClickOutside = (event) => {
      if (moreRef.current && !moreRef.current.contains(event.target)) {
        setMoreOpen(false)
      }
    }
    const onEscape = (event) => {
      if (event.key === 'Escape') setMoreOpen(false)
    }
    document.addEventListener('mousedown', onClickOutside)
    document.addEventListener('keydown', onEscape)
    return () => {
      document.removeEventListener('mousedown', onClickOutside)
      document.removeEventListener('keydown', onEscape)
    }
  }, [moreOpen])

  const openSearch = () => {
    setInitialQuery('')
    setShowSearch(true)
  }

  return (
    <>
      {showSearch && (
        <div className='fixed inset-0 z-[110] flex items-start justify-center px-3 sm:px-6'>
          <button
            type='button'
            aria-label='Close search'
            onClick={() => setShowSearch(false)}
            className='absolute inset-0 cursor-default bg-ink/55 backdrop-blur-sm'
          />
          <div className='relative z-10 mt-4 w-full animate-fade-up sm:mt-[7vh] sm:max-w-3xl'>
            <SearchBox
              onClose={() => setShowSearch(false)}
              initialQuery={initialQuery}
            />
          </div>
        </div>
      )}

      {/* Announcement ribbon */}
      <div className='relative hidden overflow-hidden bg-brand-ink text-paper md:block'>
        <div className='u-container flex h-9 items-center justify-between gap-6 text-[12px] font-medium'>
          <div className='flex min-w-0 items-center gap-2.5'>
            <Sparkles className='h-3.5 w-3.5 shrink-0 text-marigold' aria-hidden />
            <div className='relative flex-1 overflow-hidden'>
              <div className='flex w-max animate-marquee items-center gap-10 whitespace-nowrap motion-reduce:animate-none'>
                {[...ribbonMessages, ...ribbonMessages].map((message, index) => (
                  <span key={index} className='text-paper/80'>
                    {message}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div className='flex shrink-0 items-center gap-5'>
            <Link
              href='/contact'
              className='inline-flex items-center gap-1.5 text-paper/80 transition-colors hover:text-marigold'
            >
              Free counselling
              <ArrowUpRight className='h-3.5 w-3.5' aria-hidden />
            </Link>
            <a
              href='tel:+9779867072373'
              className='inline-flex items-center gap-2 border-l border-white/15 pl-5 text-paper/90 transition-colors hover:text-marigold'
            >
              <Phone className='h-3.5 w-3.5 text-marigold' aria-hidden />
              +977 984 074 7576
            </a>
          </div>
        </div>
      </div>

      <header className='sticky top-0 z-[70] border-b border-line/80 bg-background/88 backdrop-blur-xl supports-[backdrop-filter]:bg-background/78'>
        <div className='u-container flex h-[var(--header-h)] items-center gap-3 lg:gap-5'>
          <button
            type='button'
            onClick={() => window.dispatchEvent(new CustomEvent('openMobileNav'))}
            className='-ml-2 inline-flex h-11 w-11 items-center justify-center rounded-xl text-ink transition-colors hover:bg-sand hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand lg:hidden'
            aria-label='Open menu'
          >
            <Menu className='h-5 w-5' />
          </button>

          <Link
            href='/'
            className='flex shrink-0 items-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand'
            aria-label='CollegeKhoj home'
          >
            <span className='relative block h-12 w-[180px] md:h-16 md:w-[228px]'>
              <Image
                src='/images/collegekhojlogo.webp'
                alt='CollegeKhoj'
                fill
                priority
                sizes='152px'
                className='object-contain object-left'
              />
            </span>
          </Link>

          {/* Desktop navigation */}
          <nav
            aria-label='Primary'
            className='ml-2 hidden flex-1 items-center gap-0.5 lg:flex'
          >
            {primaryNav.map(({ href, label }) => {
              const active = isNavActive(pathname, href)
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={active ? 'page' : undefined}
                  className={`inline-flex h-10 items-center whitespace-nowrap rounded-xl px-3 text-[14px] font-semibold transition-colors ${
                    active
                      ? 'bg-brand/10 text-brand'
                      : 'text-ink/70 hover:bg-sand hover:text-ink'
                  }`}
                >
                  {label}
                </Link>
              )
            })}

            <div
              ref={moreRef}
              className='relative'
              onMouseEnter={() => setMoreOpen(true)}
              onMouseLeave={() => setMoreOpen(false)}
            >
              <button
                type='button'
                onClick={() => setMoreOpen((open) => !open)}
                aria-expanded={moreOpen}
                aria-haspopup='true'
                className={`inline-flex h-10 items-center gap-1 rounded-xl px-3 text-[14px] font-semibold transition-colors ${
                  moreOpen
                    ? 'bg-brand/10 text-brand'
                    : 'text-ink/70 hover:bg-sand hover:text-ink'
                }`}
              >
                More
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    moreOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden
                />
              </button>

              {moreOpen && (
                <div className='absolute left-1/2 top-full z-[80] w-[620px] -translate-x-1/2 pt-2'>
                  <div className='animate-fade-up rounded-2xl border border-line bg-card p-5 shadow-panel'>
                    <div className='grid grid-cols-[1.4fr_1fr] gap-5'>
                      <div className='grid grid-cols-2 gap-x-4 gap-y-5'>
                        {megaGroups.slice(0, 2).map((group) => (
                          <div key={group.title}>
                            <p className='mb-2 text-[11px] font-bold uppercase tracking-[0.12em] text-muted-foreground'>
                              {group.title}
                            </p>
                            <ul className='space-y-0.5'>
                              {group.links.map(({ href, label, icon: Icon }) => (
                                <li key={href}>
                                  <Link
                                    href={href}
                                    onClick={() => setMoreOpen(false)}
                                    className='flex items-center gap-2.5 rounded-lg px-2 py-2 text-[13.5px] font-medium text-ink/80 transition-colors hover:bg-sand hover:text-brand'
                                  >
                                    <Icon
                                      className='h-4 w-4 shrink-0 text-muted-foreground'
                                      aria-hidden
                                    />
                                    {label}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>

                      <div className='rounded-xl border border-line bg-sand/60 p-4'>
                        <p className='text-[11px] font-bold uppercase tracking-[0.12em] text-muted-foreground'>
                          {megaGroups[2].title}
                        </p>
                        <ul className='mt-2 space-y-0.5'>
                          {megaGroups[2].links.map(({ href, label, icon: Icon }) => (
                            <li key={href}>
                              <Link
                                href={href}
                                onClick={() => setMoreOpen(false)}
                                className='flex items-center gap-2.5 rounded-lg px-2 py-2 text-[13.5px] font-medium text-ink/80 transition-colors hover:bg-card hover:text-brand'
                              >
                                <Icon
                                  className='h-4 w-4 shrink-0 text-muted-foreground'
                                  aria-hidden
                                />
                                {label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                        <Link
                          href='/contact'
                          onClick={() => setMoreOpen(false)}
                          className='mt-4 flex items-center justify-between rounded-lg bg-brand px-3 py-2.5 text-[13px] font-semibold text-primary-foreground transition-colors hover:bg-brand-dark'
                        >
                          Talk to a counsellor
                          <ArrowUpRight className='h-4 w-4' aria-hidden />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </nav>

          <div className='ml-auto flex items-center gap-2'>
            <button
              type='button'
              onClick={openSearch}
              className='group hidden h-10 w-[240px] items-center gap-2.5 rounded-xl border border-line bg-card px-3 text-left text-[13px] text-muted-foreground transition-all hover:border-brand/35 hover:shadow-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand xl:flex'
              aria-label='Search colleges, courses and scholarships'
            >
              <Search className='h-4 w-4 text-brand' aria-hidden />
              <span className='flex-1 truncate'>Search anything…</span>
              <kbd className='rounded-md border border-line bg-background px-1.5 py-0.5 font-sans text-[10px] font-semibold text-muted-foreground'>
                ⌘K
              </kbd>
            </button>

            <button
              type='button'
              onClick={openSearch}
              className='inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-card text-ink transition-colors hover:border-brand/35 hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand xl:hidden'
              aria-label='Search'
            >
              <Search className='h-4 w-4' />
            </button>

            <Link
              href='/wishlist'
              className='hidden h-10 w-10 items-center justify-center rounded-xl border border-line bg-card text-ink transition-colors hover:border-brand/35 hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand sm:inline-flex'
              aria-label='Saved colleges'
            >
              <Heart className='h-4 w-4' />
            </Link>

            <Usericon />
          </div>
        </div>
      </header>
    </>
  )
}

export default Header
