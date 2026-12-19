'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  ArrowUpRight,
  Bookmark,
  BookOpen,
  GraduationCap,
  Home,
  Menu,
  Search,
  X
} from 'lucide-react'
import {
  isNavActive,
  megaGroups,
  primaryNav
} from '@/components/layout/nav-config'

const quickLinks = [
  { href: '/admission', label: 'Admissions open' },
  { href: '/scholarship', label: 'Scholarships' },
  { href: '/top-colleges', label: 'Rankings' }
]

const bottomNav = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/colleges', label: 'Colleges', icon: GraduationCap },
  { href: '/courses', label: 'Courses', icon: BookOpen },
  { href: '/wishlist', label: 'Saved', icon: Bookmark }
]

const Navbar = () => {
  const pathname = usePathname()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    document.body.classList.add('has-mobile-tabbar')
    return () => document.body.classList.remove('has-mobile-tabbar')
  }, [])

  useEffect(() => {
    setIsMobileMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    const openMobileNav = () => setIsMobileMenuOpen(true)
    const openSearch = () => setIsMobileMenuOpen(false)
    window.addEventListener('openMobileNav', openMobileNav)
    window.addEventListener('openSearch', openSearch)
    return () => {
      window.removeEventListener('openMobileNav', openMobileNav)
      window.removeEventListener('openSearch', openSearch)
    }
  }, [])

  useEffect(() => {
    if (!isMobileMenuOpen) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onEscape = (event) => {
      if (event.key === 'Escape') setIsMobileMenuOpen(false)
    }
    document.addEventListener('keydown', onEscape)
    return () => {
      document.body.style.overflow = previous
      document.removeEventListener('keydown', onEscape)
    }
  }, [isMobileMenuOpen])

  const openSearch = () => {
    setIsMobileMenuOpen(false)
    window.dispatchEvent(new CustomEvent('openSearch'))
  }

  return (
    <>
      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-[100] lg:hidden ${
          isMobileMenuOpen ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
        aria-hidden={!isMobileMenuOpen}
      >
        <div
          className={`absolute inset-0 bg-ink/45 backdrop-blur-sm transition-opacity duration-300 ${
            isMobileMenuOpen ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={() => setIsMobileMenuOpen(false)}
        />
        <div
          role='dialog'
          aria-modal='true'
          aria-label='Site menu'
          className={`absolute left-0 top-0 flex h-full w-[90%] max-w-[400px] flex-col bg-background shadow-panel transition-transform duration-300 ease-soft ${
            isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div className='flex items-center justify-between border-b border-line px-5 py-4'>
            <div>
              <p className='eyebrow'>Menu</p>
              <p className='mt-1.5 font-display text-xl font-semibold text-ink'>
                Explore CollegeKhoj
              </p>
            </div>
            <button
              type='button'
              onClick={() => setIsMobileMenuOpen(false)}
              className='inline-flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-card text-ink transition-colors hover:bg-sand hover:text-brand'
              aria-label='Close menu'
            >
              <X className='h-5 w-5' />
            </button>
          </div>

          <button
            type='button'
            onClick={openSearch}
            className='mx-5 mt-5 flex min-h-12 items-center gap-3 rounded-2xl border border-line bg-card px-4 text-left text-[14px] text-muted-foreground shadow-sm transition-colors hover:border-brand/35'
          >
            <Search className='h-4 w-4 text-brand' aria-hidden />
            Search colleges, courses, scholarships
            <kbd className='ml-auto rounded-md border border-line px-1.5 py-0.5 text-[10px] font-semibold'>
              ⌘K
            </kbd>
          </button>

          <nav className='flex-1 overflow-y-auto px-5 py-5'>
            <ul className='space-y-1'>
              {primaryNav.map(({ href, label, icon: Icon }) => {
                const active = isNavActive(pathname, href)
                return (
                  <li key={href}>
                    <Link
                      href={href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`flex items-center gap-3 rounded-2xl px-3.5 py-3 text-[16px] font-semibold transition-colors ${
                        active
                          ? 'bg-brand/8 text-brand'
                          : 'text-ink hover:bg-sand hover:text-brand'
                      }`}
                    >
                      <span
                        className={`inline-flex h-9 w-9 items-center justify-center rounded-xl ${
                          active
                            ? 'bg-brand text-primary-foreground'
                            : 'bg-sand text-brand'
                        }`}
                      >
                        <Icon className='h-4 w-4' aria-hidden />
                      </span>
                      {label}
                      <ArrowUpRight
                        className='ml-auto h-4 w-4 text-muted-foreground'
                        aria-hidden
                      />
                    </Link>
                  </li>
                )
              })}
            </ul>

            <div className='mt-6 flex flex-wrap gap-2'>
              {quickLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className='pill'
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <div className='mt-7 space-y-5'>
              {megaGroups.map((group) => (
                <div key={group.title}>
                  <p className='mb-2 text-[11px] font-bold uppercase tracking-[0.12em] text-muted-foreground'>
                    {group.title}
                  </p>
                  <div className='grid grid-cols-2 gap-1'>
                    {group.links.map(({ href, label }) => (
                      <Link
                        key={href}
                        href={href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className='rounded-lg px-2 py-2 text-[13.5px] font-medium text-ink/75 transition-colors hover:bg-sand hover:text-brand'
                      >
                        {label}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </nav>

          <div className='border-t border-line px-5 py-4'>
            <p className='text-[11px] font-bold uppercase tracking-[0.12em] text-muted-foreground'>
              Need help?
            </p>
            <a
              href='tel:+9779867072373'
              className='mt-1.5 block font-display text-lg font-semibold text-ink'
            >
              +977 984 074 7576
            </a>
            <a
              href='mailto:info@kuncollege.com'
              className='mt-0.5 block text-sm text-muted-foreground'
            >
              info@kuncollege.com
            </a>
          </div>
        </div>
      </div>

      {/* Mobile bottom navigation */}
      <nav
        aria-label='Quick navigation'
        className='fixed inset-x-0 bottom-0 z-[65] border-t border-line bg-background/95 backdrop-blur-xl lg:hidden'
        style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
      >
        <div className='mx-auto grid max-w-md grid-cols-5'>
          {bottomNav.map(({ href, label, icon: Icon }) => {
            const active = isNavActive(pathname, href)
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? 'page' : undefined}
                className={`flex flex-col items-center gap-1 py-2.5 text-[10.5px] font-semibold transition-colors ${
                  active ? 'text-brand' : 'text-muted-foreground'
                }`}
              >
                <Icon
                  className={`h-5 w-5 ${active ? 'fill-brand/10' : ''}`}
                  aria-hidden
                />
                {label}
              </Link>
            )
          })}
          <button
            type='button'
            onClick={() => setIsMobileMenuOpen(true)}
            className='flex flex-col items-center gap-1 py-2.5 text-[10.5px] font-semibold text-muted-foreground transition-colors hover:text-brand'
          >
            <Menu className='h-5 w-5' aria-hidden />
            Menu
          </button>
        </div>
      </nav>
    </>
  )
}

export default Navbar
