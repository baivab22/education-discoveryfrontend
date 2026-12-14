'use client'

import { useState, useEffect } from 'react'
import {
  ArrowUpRight,
  BadgeCheck,
  Building2,
  GraduationCap,
  Heart,
  MapPin
} from 'lucide-react'
import { useToast } from '@/hooks/use-toast'
import { useSelector } from 'react-redux'
import { authFetch } from '@/app/utils/authFetch'
import Link from 'next/link'
import Image from 'next/image'
import { motion, useReducedMotion } from 'framer-motion'

const CollegeCard = ({
  college: collegeProp,
  name: nameProp,
  location: locationProp,
  collegeId: collegeIdProp,
  slug: slugProp,
  collegeImage: collegeImageProp,
  instituteType: instituteTypeProp,
  universityName: universityNameProp,
  logo: logoProp,
  degrees: degreesProp,
  isVerified: isVerifiedProp,
  wishlistCollegeIds,
  onWishlistUpdate
}) => {
  const { toast } = useToast()
  const user = useSelector((state) => state.user.data)
  const prefersReducedMotion = useReducedMotion()

  const name = collegeProp?.name ?? nameProp
  const slug = collegeProp?.slug ?? slugProp
  const collegeId = collegeProp?.id ?? collegeIdProp
  const collegeImage =
    collegeProp?.featured_img ?? collegeProp?.featuredImg ?? collegeImageProp
  const instituteType =
    instituteTypeProp ??
    collegeProp?.institute_type ??
    collegeProp?.instituteType
  const universityName =
    universityNameProp ??
    collegeProp?.university?.fullname ??
    collegeProp?.university?.name
  const logo =
    logoProp ??
    collegeProp?.college_logo ??
    collegeProp?.logo ??
    '/images/collegekhoj-mark.png'
  const degrees = degreesProp ?? collegeProp?.degrees ?? []
  const isVerified = isVerifiedProp ?? collegeProp?.is_verified

  const addressObj = collegeProp?.collegeAddress || collegeProp?.address
  const location =
    locationProp ??
    (addressObj
      ? [addressObj.street || addressObj.city, addressObj.district]
          .filter(Boolean)
          .join(', ')
      : '')

  const isParentControlledWishlist =
    wishlistCollegeIds != null && typeof onWishlistUpdate === 'function'
  const isInWishlistFromParent = wishlistCollegeIds?.has(collegeId)

  const [isInWishlistLocal, setIsInWishlistLocal] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const isInWishlist = isParentControlledWishlist
    ? isInWishlistFromParent
    : isInWishlistLocal

  useEffect(() => {
    if (!isParentControlledWishlist && user?.id && collegeId) {
      checkWishlistStatus()
    }
  }, [user?.id, collegeId, isParentControlledWishlist])

  const checkWishlistStatus = async () => {
    try {
      const response = await authFetch(
        `${process.env.baseUrl}/wishlist?user_id=${user.id}`,
        { method: 'GET', headers: { 'Content-Type': 'application/json' } }
      )
      if (!response.ok) return
      const data = await response.json()
      const inList = (data.items || []).some(
        (item) => item.college?.id === collegeId
      )
      setIsInWishlistLocal(inList)
    } catch {
      setIsInWishlistLocal(false)
    }
  }

  const handleWishlistToggle = async (e) => {
    e.stopPropagation()
    if (!user) {
      toast({
        title: 'Sign in required',
        description: 'Create an account to save colleges to your shortlist.',
        variant: 'destructive'
      })
      return
    }

    setIsLoading(true)
    try {
      const method = isInWishlist ? 'DELETE' : 'POST'
      const response = await authFetch(`${process.env.baseUrl}/wishlist`, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ college_id: collegeId, user_id: user.id })
      })
      if (!response.ok) throw new Error('Wishlist request failed')

      if (isParentControlledWishlist && onWishlistUpdate) {
        const newSet = new Set(wishlistCollegeIds)
        if (method === 'DELETE') newSet.delete(collegeId)
        else newSet.add(collegeId)
        onWishlistUpdate(newSet)
      } else {
        setIsInWishlistLocal(!isInWishlist)
      }

      toast({
        title:
          method === 'DELETE' ? 'Removed from shortlist' : 'Saved to shortlist',
        description:
          method === 'DELETE'
            ? 'The college has been removed from your saved list.'
            : 'You can find this college in your saved list.'
      })
    } catch (err) {
      console.error('Wishlist update error:', err)
      toast({
        title: 'Something went wrong',
        description: 'Could not update your shortlist. Please try again.',
        variant: 'destructive'
      })
    } finally {
      setIsLoading(false)
    }
  }

  const canSave = (() => {
    if (!user) return false
    try {
      const roles =
        typeof user.role === 'string' ? JSON.parse(user.role) : user.role
      return !(roles?.admin || roles?.editor)
    } catch {
      return true
    }
  })()

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
      whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
      className='card card-hover group relative flex h-full flex-col overflow-hidden rounded-[1.5rem]'
    >
      <div className='relative aspect-[16/10] w-full overflow-hidden bg-sand'>
        <Image
          src={collegeImage || '/images/cover-placeholder.svg'}
          alt={name || 'College'}
          fill
          sizes='(max-width: 767px) 100vw, (max-width: 1280px) 40vw, 32vw'
          className='object-cover transition-transform duration-700 ease-soft group-hover:scale-[1.04]'
        />
        <div className='absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-transparent' />

        <div className='absolute left-4 top-4 z-10 flex flex-wrap gap-2'>
          <span className='inline-flex min-h-7 items-center rounded-full border border-white/60 bg-white/92 px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-[0.08em] text-ink shadow-sm backdrop-blur'>
            {instituteType || 'College'}
          </span>
          {isVerified && (
            <span className='inline-flex min-h-7 items-center gap-1 rounded-full border border-white/30 bg-brand/90 px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-[0.06em] text-white shadow-sm backdrop-blur'>
              <BadgeCheck className='h-3 w-3' aria-hidden />
              Verified
            </span>
          )}
        </div>

        {canSave && (
          <div className='absolute right-4 top-4 z-10'>
            <button
              type='button'
              onClick={handleWishlistToggle}
              disabled={isLoading}
              aria-label={
                isInWishlist ? 'Remove from shortlist' : 'Save to shortlist'
              }
              aria-pressed={isInWishlist}
              className='inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/60 bg-white/92 text-ink shadow-sm backdrop-blur transition-colors hover:border-brand/30 hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand disabled:opacity-50'
            >
              <Heart
                className={`h-4 w-4 transition-colors ${
                  isInWishlist
                    ? 'fill-destructive text-destructive'
                    : 'text-ink/70'
                }`}
                aria-hidden
              />
            </button>
          </div>
        )}

        <span className='absolute -bottom-6 left-5 z-10 flex h-14 w-14 items-center justify-center rounded-2xl border border-line bg-card p-2 shadow-card'>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logo} alt='' className='h-full w-full object-contain' />
        </span>
      </div>

      <div className='flex min-w-0 flex-1 flex-col p-5 pt-9 sm:p-6 sm:pt-10'>
        <div className='min-w-0 flex-1'>
          <h3 className='font-display text-xl font-semibold leading-snug tracking-[-0.02em] text-ink md:text-[1.3rem]'>
            <Link
              href={slug ? `/colleges/${slug}` : '/colleges'}
              className='line-clamp-2 transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand'
            >
              {name}
            </Link>
          </h3>

          <div className='mt-3 space-y-2'>
            {universityName && (
              <p className='flex items-center gap-2 text-[13px] font-medium text-ink/70'>
                <Building2 className='h-4 w-4 shrink-0 text-brand' aria-hidden />
                <span className='truncate'>{universityName}</span>
              </p>
            )}
            {location && (
              <p className='flex items-center gap-2 text-[13px] text-muted-foreground'>
                <MapPin className='h-4 w-4 shrink-0 text-brand' aria-hidden />
                <span className='truncate'>{location}</span>
              </p>
            )}
          </div>

          {degrees?.length > 0 && (
            <div className='mt-4'>
              <p className='mb-2 flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-[0.1em] text-muted-foreground'>
                <GraduationCap className='h-3.5 w-3.5 text-brand' aria-hidden />
                Programs
              </p>
              <div className='flex flex-wrap gap-1.5'>
                {degrees.slice(0, 3).map((prog) => {
                  const abbreviation =
                    prog.short_name ||
                    prog.shortName ||
                    prog.title?.match(/\(([^)]+)\)/)?.[1] ||
                    prog.title
                  return prog.slug ? (
                    <Link
                      key={prog.id || abbreviation}
                      href={`/degree/${prog.slug || ''}`}
                      className='max-w-[150px] truncate rounded-lg border border-line bg-sand/70 px-2.5 py-1 text-[11.5px] font-semibold text-ink/75 transition-colors hover:border-brand/30 hover:bg-brand/5 hover:text-brand'
                    >
                      {abbreviation}
                    </Link>
                  ) : (
                    <span
                      key={prog.id || abbreviation}
                      className='max-w-[150px] truncate rounded-lg border border-line bg-sand/70 px-2.5 py-1 text-[11.5px] font-semibold text-ink/75'
                    >
                      {abbreviation}
                    </span>
                  )
                })}
                {degrees.length > 3 && (
                  <span className='inline-flex items-center px-1 text-[11.5px] font-medium text-muted-foreground'>
                    +{degrees.length - 3}
                  </span>
                )}
              </div>
            </div>
          )}
        </div>

        <div className='mt-5 flex items-center gap-2 border-t border-line pt-4'>
          <Link
            href={slug ? `/colleges/${slug}` : '/colleges'}
            className='inline-flex min-h-10 flex-1 items-center justify-center gap-1.5 rounded-xl bg-brand/8 px-3 text-[13px] font-semibold text-brand transition-colors hover:bg-brand hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand'
          >
            View college
            <ArrowUpRight className='h-4 w-4' aria-hidden />
          </Link>
          <Link
            href={slug ? `/colleges/apply/${slug}` : '/colleges'}
            className='inline-flex min-h-10 items-center justify-center rounded-xl px-3 text-[13px] font-semibold text-ink/70 transition-colors hover:bg-sand hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand'
          >
            Apply
          </Link>
        </div>
      </div>
    </motion.article>
  )
}

export default CollegeCard
