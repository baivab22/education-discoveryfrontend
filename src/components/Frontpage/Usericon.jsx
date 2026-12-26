'use client'
import Link from 'next/link'
import { useState, useEffect, useRef } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { usePathname } from 'next/navigation'
import { Bookmark, ChevronDown, LayoutDashboard, LogOut, UserRound } from 'lucide-react'
import { authFetch } from '@/app/utils/authFetch'
import { removeUser } from '../../app/utils/userSlice'
import { clearAuthCookie } from '../../app/utils/authCookies'
import ConfirmationDialog from '@/ui/molecules/ConfirmationDialog'

// Profile data is shared across the whole site and rarely changes. Cache it
// briefly so navigating between pages doesn't re-request /users/profile.
const profileCache = new Map()
const PROFILE_TTL = 5 * 60 * 1000

const fetchProfileCached = async (key) => {
  const cached = profileCache.get(key)
  if (cached && Date.now() - cached.at < PROFILE_TTL) return cached.value
  const promise = authFetch(`${process.env.baseUrl}/users/profile`)
    .then((response) => response.json())
    .catch((error) => {
      profileCache.delete(key)
      throw error
    })
  profileCache.set(key, { at: Date.now(), value: promise })
  return promise
}

export default function UserDropdown() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const [isLogoutDialogOpen, setIsLogoutDialogOpen] = useState(false)
  const dropdownRef = useRef(null)
  const pathname = usePathname()
  const dispatch = useDispatch()

  const user = useSelector((state) => state.user?.data)
  const [profile, setProfile] = useState(null)

  useEffect(() => {
    const token =
      typeof window !== 'undefined' ? localStorage.getItem('access_token') : null
    const hasUser = user !== null && user !== undefined
    setIsLoggedIn(!!(token || hasUser))

    const cacheKey = user?.id || token
    if ((token || hasUser) && cacheKey) {
      const fetchLatestProfile = async () => {
        try {
          const data = await fetchProfileCached(cacheKey)
          if (data?.user) setProfile(data.user)
        } catch (error) {
          console.error('Error fetching latest profile:', error)
        }
      }
      fetchLatestProfile()
    }
  }, [user])

  const currentUser = profile || user

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false)
      }
    }
    const handleEscape = (event) => {
      if (event.key === 'Escape') setIsDropdownOpen(false)
    }
    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleEscape)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [])

  const handleLogoutConfirm = async () => {
    setIsLogoutDialogOpen(false)

    const performLogout = () => {
      clearAuthCookie()
      dispatch(removeUser())
      localStorage.removeItem('access_token')
      localStorage.removeItem('refreshToken')
      localStorage.clear()
      window.location.href = '/sign-in'
    }

    try {
      const response = await fetch(`${process.env.baseUrl}/auth/logout`, {
        method: 'POST',
        credentials: 'include'
      })
      if (!response.ok && ![400, 401, 403].includes(response.status)) {
        console.warn('Logout API call failed, but proceeding with logout')
      }
      performLogout()
    } catch (error) {
      if (
        !error.message?.includes('400') &&
        !error.message?.includes('401') &&
        !error.message?.includes('403')
      ) {
        console.error('Logout error:', error)
      }
      performLogout()
    }
  }

  const isApplyPage =
    pathname?.includes('/colleges/apply') || pathname?.includes('/schools/apply')

  if (isLoggedIn) {
    const name = [currentUser?.firstName, currentUser?.lastName]
      .filter(Boolean)
      .join(' ')
    const avatar = currentUser?.profileImageUrl || currentUser?.profile_image_url
    const initials = name
      ? name
          .split(' ')
          .map((part) => part.charAt(0))
          .slice(0, 2)
          .join('')
          .toUpperCase()
      : ''

    return (
      <>
        <div className='relative' ref={dropdownRef}>
          <button
            type='button'
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            aria-expanded={isDropdownOpen}
            aria-haspopup='menu'
            className='flex h-11 items-center gap-2.5 px-1 text-left transition-opacity hover:opacity-80 focus:outline-none'
          >
            <span className='flex h-8 w-8 items-center justify-center overflow-hidden border border-line bg-sand text-[11px] font-semibold text-ink'>
              {avatar ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={avatar} alt='' className='h-full w-full object-cover' />
              ) : initials ? (
                initials
              ) : (
                <UserRound className='h-4 w-4' aria-hidden />
              )}
            </span>
            <span className='hidden flex-col items-start leading-tight xl:flex'>
              <span className='max-w-[120px] truncate text-[12px] font-semibold text-ink'>
                {name || 'My account'}
              </span>
              <span className='text-[10px] uppercase tracking-[0.12em] text-muted-foreground'>
                Dashboard
              </span>
            </span>
            <ChevronDown
              className={`hidden h-3.5 w-3.5 text-muted-foreground transition-transform duration-200 xl:block ${
                isDropdownOpen ? 'rotate-180' : ''
              }`}
              aria-hidden
            />
          </button>

          {isDropdownOpen && (
            <div
              role='menu'
              className='absolute right-0 top-full z-50 mt-2 w-60 border border-line bg-card py-1 shadow-lift'
            >
              <div className='border-b border-line px-4 py-3 xl:hidden'>
                <p className='truncate text-[13px] font-semibold text-ink'>
                  {name || 'My account'}
                </p>
                <p className='truncate text-[11px] text-muted-foreground'>
                  {currentUser?.email}
                </p>
              </div>

              <Link
                href='/dashboard'
                role='menuitem'
                onClick={() => setIsDropdownOpen(false)}
                className='flex items-center gap-3 px-4 py-2.5 text-[13px] font-medium text-ink transition-colors hover:bg-sand'
              >
                <LayoutDashboard className='h-4 w-4 text-muted-foreground' aria-hidden />
                Dashboard
              </Link>
              <Link
                href='/wishlist'
                role='menuitem'
                onClick={() => setIsDropdownOpen(false)}
                className='flex items-center gap-3 px-4 py-2.5 text-[13px] font-medium text-ink transition-colors hover:bg-sand'
              >
                <Bookmark className='h-4 w-4 text-muted-foreground' aria-hidden />
                Saved colleges
              </Link>
              <Link
                href='/dashboard/profile'
                role='menuitem'
                onClick={() => setIsDropdownOpen(false)}
                className='flex items-center gap-3 px-4 py-2.5 text-[13px] font-medium text-ink transition-colors hover:bg-sand'
              >
                <UserRound className='h-4 w-4 text-muted-foreground' aria-hidden />
                Profile
              </Link>

              <div className='my-1 h-px bg-line' />

              <button
                type='button'
                role='menuitem'
                onClick={() => {
                  setIsDropdownOpen(false)
                  setIsLogoutDialogOpen(true)
                }}
                className='flex w-full items-center gap-3 px-4 py-2.5 text-left text-[13px] font-medium text-ink transition-colors hover:bg-destructive/5 hover:text-destructive'
              >
                <LogOut className='h-4 w-4 text-muted-foreground' aria-hidden />
                Sign out
              </button>
            </div>
          )}
        </div>

        <ConfirmationDialog
          open={isLogoutDialogOpen}
          onClose={() => setIsLogoutDialogOpen(false)}
          onConfirm={handleLogoutConfirm}
          title='Sign out'
          message='Are you sure you want to sign out of your account?'
          confirmText='Sign out'
          cancelText='Cancel'
        />
      </>
    )
  }

  if (isApplyPage) return null

  return (
    <div className='flex shrink-0 items-center gap-1 sm:gap-3'>
      <Link
        href='/sign-in'
        className='hidden whitespace-nowrap px-3 py-2 text-[12px] font-semibold text-ink transition-colors hover:text-brand sm:inline-flex'
      >
        Sign in
      </Link>
      <Link
        href='/sign-in?mode=signup'
        className='btn btn-primary h-9 shrink-0 whitespace-nowrap px-2.5 text-[11px] sm:px-3.5'
      >
        <span className='sm:hidden'>Join</span>
        <span className='hidden sm:inline'>Join CollegePaila</span>
      </Link>
    </div>
  )
}
