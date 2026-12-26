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
  universities: universitiesProp,
  programs: programsProp,
  collegePrograms: collegeProgramsProp,
  programmes: programmesProp,
  isVerified: isVerifiedProp,
  compact = false,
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
  const logo = logoProp ?? collegeProp?.college_logo ?? collegeProp?.logo ?? ''
  const degrees = degreesProp ?? collegeProp?.degrees ?? []
  const universities =
    universitiesProp ??
    collegeProp?.universities ??
    (collegeProp?.university ? [collegeProp.university] : [])
  const rawPrograms =
    programsProp ??
    collegeProgramsProp ??
    programmesProp ??
    collegeProp?.collegePrograms ??
    collegeProp?.collegeCourses ??
    collegeProp?.programs ??
    collegeProp?.programmes ??
    []
  const programs = (Array.isArray(rawPrograms) ? rawPrograms : [])
    .map((item) => {
      const program = item?.program || item
      return {
        id: item?.id || program?.id,
        title:
          program?.title || program?.name || item?.title || item?.name || '',
        slug: program?.slug || item?.slug
      }
    })
    .filter((program) => program.title)
    .filter(
      (program, index, all) =>
        all.findIndex((candidate) =>
          candidate.slug
            ? candidate.slug === program.slug
            : candidate.title === program.title
        ) === index
    )
  const offeredPrograms =
    programs.length > 0
      ? programs
      : (Array.isArray(degrees) ? degrees : []).map((degree) => ({
          id: degree.id,
          title:
            degree.title ||
            degree.name ||
            degree.short_name ||
            degree.shortName ||
            '',
          slug: degree.slug
        }))
  const isVerified = isVerifiedProp ?? collegeProp?.is_verified
  const initials = (name || 'College')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase()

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
      <div
        className={`relative w-full overflow-hidden bg-sand ${
          compact ? 'aspect-[16/9]' : 'aspect-[16/10]'
        }`}
      >
        {collegeImage ? (
          <Image
            src={collegeImage}
            alt={`${name || 'College'} campus`}
            fill
            sizes='(max-width: 767px) 100vw, (max-width: 1280px) 40vw, 32vw'
            className='object-cover transition-transform duration-700 ease-soft group-hover:scale-[1.04]'
          />
        ) : (
          <div className='flex h-full w-full items-center justify-center bg-gradient-to-br from-sand to-card'>
            <span className='flex h-20 w-20 items-center justify-center rounded-2xl border border-brand/20 bg-card text-2xl font-bold text-brand shadow-card'>
              {initials}
            </span>
          </div>
        )}
        <div className='absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-transparent' />

        <div className='pointer-events-none absolute left-4 top-4 z-10 flex flex-wrap gap-2'>
          <span className='inline-flex min-h-7 items-center rounded-full border border-white bg-white px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-[0.08em] text-ink shadow-sm'>
            {instituteType || 'College'}
          </span>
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
              className='inline-flex h-9 w-9 items-center justify-center rounded-full border border-white bg-white text-ink shadow-sm transition-colors hover:border-brand/30 hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand disabled:opacity-50'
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

        <span
          className={`pointer-events-none absolute z-10 flex items-center justify-center rounded-xl border border-line bg-card p-1.5 shadow-card ${
            compact
              ? '-bottom-4 left-4 h-10 w-10'
              : '-bottom-6 left-5 h-14 w-14 p-2'
          }`}
        >
          {logo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={logo}
              alt={`${name} logo`}
              className='h-full w-full object-contain'
            />
          ) : (
            <span className='flex h-full w-full items-center justify-center rounded-lg bg-brand/10 text-xs font-bold text-brand'>
              {initials}
            </span>
          )}
        </span>
      </div>

      <Link
        href={slug ? `/colleges/${slug}` : '/colleges'}
        aria-label={`View ${name || 'college'} details`}
        className='absolute inset-0 z-[1] rounded-[1.5rem] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand'
      />

      <div
        className={`flex min-w-0 flex-1 flex-col ${
          compact ? 'p-3.5 pt-6' : 'p-4 pt-7 sm:p-5 sm:pt-8'
        }`}
      >
        <div className='min-w-0 flex-1'>
          {/* College name + verified badge */}
          <div className='flex items-start gap-1.5'>
            <h3
              className={`min-w-0 flex-1 font-display font-semibold leading-snug tracking-[-0.02em] text-ink ${
                compact ? 'text-base' : 'text-xl md:text-[1.3rem]'
              }`}
            >
              <Link
                href={slug ? `/colleges/${slug}` : '/colleges'}
                className={`relative z-10 ${compact ? 'line-clamp-1' : 'line-clamp-2'} transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand`}
              >
                {name}
              </Link>
            </h3>
            {isVerified && (
              <BadgeCheck
                className='mt-0.5 h-[1.15rem] w-[1.15rem] shrink-0 fill-brand/15 text-brand'
                aria-label='Verified institution'
                role='img'
              />
            )}
          </div>

          {/* Location */}
          {location && (
            <p
              className={`flex items-center gap-1.5 text-[12.5px] font-medium text-muted-foreground ${
                compact ? 'mt-1.5' : 'mt-2'
              }`}
            >
              <MapPin className='h-4 w-4 shrink-0 text-brand' aria-hidden />
              <span className='line-clamp-1'>{location}</span>
            </p>
          )}

          {/* Affiliated university */}
          {(universities.length > 0 || universityName) && (
            <div className={`space-y-1.5 ${compact ? 'mt-1.5' : 'mt-2'}`}>
              {universities.length > 0 ? (
                universities.map((university) => (
                  <p
                    key={
                      university.id || university.slug || university.fullname
                    }
                    className='flex items-start gap-1.5 text-[12.5px] font-medium text-ink/70'
                  >
                    <Building2
                      className='mt-0.5 h-4 w-4 shrink-0 text-brand'
                      aria-hidden
                    />
                    <span className='line-clamp-1'>
                      {university.fullname || university.name || universityName}
                    </span>
                  </p>
                ))
              ) : (
                <p className='flex items-center gap-1.5 text-[12.5px] font-medium text-ink/70'>
                  <Building2
                    className='h-4 w-4 shrink-0 text-brand'
                    aria-hidden
                  />
                  <span className='line-clamp-1'>{universityName}</span>
                </p>
              )}
            </div>
          )}

          {/* Programs offered */}
          {offeredPrograms.length > 0 && (
            <div className={compact ? 'mt-3' : 'mt-4'}>
              <div className='mb-2 flex items-center justify-between gap-3'>
                <p className='flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.08em] text-ink/55'>
                  <GraduationCap
                    className='h-3.5 w-3.5 text-brand'
                    aria-hidden
                  />
                  Programs offered
                </p>
                <span className='shrink-0 rounded-full bg-sand px-2 py-0.5 text-[10.5px] font-bold text-ink/60'>
                  {offeredPrograms.length}
                </span>
              </div>
              <div className='flex flex-wrap gap-1.5'>
                {offeredPrograms.slice(0, compact ? 3 : 4).map((program) => {
                  const programHref = program.slug
                    ? `/programs/${program.slug}`
                    : null
                  const ProgramLabel = programHref ? Link : 'span'
                  return (
                    <ProgramLabel
                      key={program.id || program.slug || program.title}
                      {...(programHref ? { href: programHref } : {})}
                      className='group/program relative z-10 inline-flex max-w-full items-center gap-1 rounded-full border border-line bg-sand/60 px-2.5 py-1.5 text-[11.5px] font-semibold leading-none text-ink/75 transition-colors hover:border-brand/40 hover:bg-brand/[0.06] hover:text-brand'
                      title={program.title}
                    >
                      <span className='line-clamp-1'>{program.title}</span>
                      {programHref && (
                        <ArrowUpRight
                          className='h-3 w-3 shrink-0 opacity-45 transition-transform group-hover/program:-translate-y-0.5 group-hover/program:translate-x-0.5 group-hover/program:opacity-100'
                          aria-hidden
                        />
                      )}
                    </ProgramLabel>
                  )
                })}
                {offeredPrograms.length > (compact ? 3 : 4) && (
                  <Link
                    href={slug ? `/colleges/${slug}#programs` : '/colleges'}
                    className='relative z-10 inline-flex items-center rounded-full border border-dashed border-line px-2.5 py-1.5 text-[11.5px] font-bold leading-none text-brand transition-colors hover:border-brand/50 hover:text-brand/75'
                  >
                    +{offeredPrograms.length - (compact ? 3 : 4)} more
                  </Link>
                )}
              </div>
            </div>
          )}
        </div>

        <div
          className={`flex items-center gap-2 border-t border-line ${
            compact ? 'mt-2.5 pt-2.5' : 'mt-4 pt-3'
          }`}
        >
          <Link
            href={slug ? `/colleges/${slug}` : '/colleges'}
            className={`relative z-10 inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-brand/8 font-semibold text-brand transition-colors hover:bg-brand hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand ${compact ? 'min-h-8 px-2.5 text-[11px]' : 'min-h-10 rounded-xl px-3 text-[13px]'}`}
          >
            View college
            <ArrowUpRight
              className={compact ? 'h-3.5 w-3.5' : 'h-4 w-4'}
              aria-hidden
            />
          </Link>
          <Link
            href={slug ? `/colleges/apply/${slug}` : '/colleges'}
            className={`relative z-10 inline-flex items-center justify-center px-2 font-semibold text-ink/70 transition-colors hover:bg-sand hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand ${compact ? 'min-h-8 rounded-lg text-xs' : 'min-h-10 rounded-xl px-3 text-[13px]'}`}
          >
            Apply
          </Link>
        </div>
      </div>
    </motion.article>
  )
}

export default CollegeCard
