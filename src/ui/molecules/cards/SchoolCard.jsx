'use client'

import { useState, useEffect } from 'react'
import { Heart, Info, GraduationCap, MapPin, BadgeCheck } from 'lucide-react'
import { useToast } from '@/hooks/use-toast'
import { useSelector } from 'react-redux'
import { authFetch } from '@/app/utils/authFetch'
import Link from 'next/link'

import Image from 'next/image'

const SchoolCard = ({
  college: collegeProp,
  name: nameProp,
  location: locationProp,
  collegeId: collegeIdProp,
  slug: slugProp,
  collegeImage: collegeImageProp,
  instituteType: instituteTypeProp,
  universityName: universityNameProp,
  logo: logoProp,
  tags: tagsProp,
  isVerified: isVerifiedProp,
  wishlistCollegeIds,
  onWishlistUpdate
}) => {
  const { toast } = useToast()
  const user = useSelector((state) => state.user.data)

  const name = collegeProp?.name ?? nameProp
  const slug = collegeProp?.slug ?? collegeProp?.slug ?? slugProp
  const collegeId = collegeProp?.id ?? collegeIdProp
  const collegeImage =
    collegeProp?.featured_img ?? collegeProp?.featuredImg ?? collegeImageProp
  const instituteType =
    instituteTypeProp ??
    collegeProp?.institute_type ??
    collegeProp?.instituteType
  const universityName =
    collegeProp?.university?.fullname ??
    collegeProp?.university?.name ??
    universityNameProp
  const logo =
    logoProp ?? collegeProp?.college_logo ?? '/images/collegepaila-mark.png'
  const tags = tagsProp ?? []
  const isVerified = isVerifiedProp ?? collegeProp?.is_verified

  const location =
    locationProp ??
    (collegeProp?.collegeAddress || collegeProp?.address
      ? [
          collegeProp?.collegeAddress?.street || collegeProp?.address?.street,
          collegeProp?.collegeAddress?.city ||
            collegeProp?.address?.city ||
            collegeProp?.collegeAddress?.district ||
            collegeProp?.address?.district
        ]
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
        title: 'Sign in Required',
        description: 'Please sign in to manage your wishlist',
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
        title: 'Success',
        description:
          method === 'DELETE'
            ? 'Successfully removed from wishlist'
            : 'Successfully added to wishlist'
      })
    } catch (err) {
      console.error('Wishlist update error:', err)
      toast({
        title: 'Error',
        description: 'Failed to update wishlist. Please try again.',
        variant: 'destructive'
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <article className='group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-card shadow-card transition-all duration-200 hover:-translate-y-1 hover:border-brand/30 hover:shadow-lift'>
      {/* Banner / Featured Image */}
      <div className='relative aspect-[16/9] w-full overflow-hidden bg-sand'>
        <Image
          src={collegeImage || '/images/cover-placeholder.svg'}
          alt={name || 'School'}
          fill
          sizes='(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw'
          className='object-cover transition-transform duration-700 ease-soft group-hover:scale-[1.04]'
        />
        <div className='absolute inset-0 bg-gradient-to-t from-ink/45 via-ink/5 to-transparent opacity-70' />

        <div className='absolute left-3 top-3 z-10 flex gap-2'>
          <span className='rounded-full bg-paper/95 px-3 py-1 text-xs font-semibold text-brand shadow-sm backdrop-blur-sm'>
            {instituteType || 'School'}
          </span>
        </div>

        <div className='absolute right-3 top-3 z-10'>
          {(() => {
            if (!user) return null
            try {
              const roles =
                typeof user.role === 'string'
                  ? JSON.parse(user.role)
                  : user.role
              if (roles?.admin || roles?.editor) return null
            } catch (err) {
              console.error('Error parsing user roles:', err)
            }
            return (
              <button
                type='button'
                onClick={handleWishlistToggle}
                disabled={isLoading}
                aria-label='Toggle wishlist'
                className='border border-line/40 bg-paper/90 p-2 backdrop-blur-sm transition-colors hover:bg-paper'
              >
                <Heart
                  className={`h-3.5 w-3.5 transition-all ${
                    isInWishlist
                      ? 'fill-destructive text-destructive'
                      : 'text-ink/60'
                  } ${isLoading ? 'opacity-50' : ''}`}
                  aria-hidden
                />
              </button>
            )
          })()}
        </div>
      </div>

      {/* Content Section */}
      <div className='flex min-w-0 flex-1 flex-col p-5'>
        {/* Logo and Title Header */}
        <div className='mb-4 flex items-start gap-3'>
          {logo && (
            <div className='relative hidden h-10 w-10 flex-shrink-0 items-center justify-center overflow-hidden border border-line bg-paper sm:flex'>
              <img
                src={logo}
                alt=''
                className='h-full w-full object-contain p-1'
              />
            </div>
          )}
          <div className='min-w-0 flex-1'>
            <h3 className='mb-2 flex items-center gap-1.5 line-clamp-2 font-display text-lg font-semibold leading-snug text-ink'>
              <Link
                href={slug ? `/schools/${slug}` : '/schools'}
                className='transition-colors hover:text-brand focus-visible:text-brand'
              >
                {name}
              </Link>
              {isVerified && (
                <BadgeCheck
                  className='h-4 w-4 flex-shrink-0 text-brand'
                  aria-label='Verified'
                />
              )}
            </h3>
            {location && (
              <div className='flex items-center gap-1.5 text-sm font-medium text-muted-foreground'>
                <MapPin
                  className='h-3 w-3 flex-shrink-0 text-brand'
                  aria-hidden
                />
                <span className='truncate'>{location}</span>
              </div>
            )}
          </div>
        </div>

        {universityName && (
          <p className='mb-3 line-clamp-1 border-l-2 border-line pl-2.5 text-sm text-muted-foreground'>
            {universityName}
          </p>
        )}

        {tags?.length > 0 && (
          <div className='mb-5 flex flex-wrap gap-1.5'>
            {tags.slice(0, 4).map((tag, idx) => (
              <span
                key={idx}
                className='whitespace-nowrap rounded-full border border-line bg-sand px-2.5 py-1 text-xs font-medium text-ink/80'
              >
                {tag}
              </span>
            ))}
            {tags.length > 4 && (
              <span className='ml-0.5 self-center text-xs font-medium text-muted-foreground'>
                +{tags.length - 4} more
              </span>
            )}
          </div>
        )}

        <div className='mt-auto flex items-center gap-2 border-t border-line pt-4'>
          <Link
            href={slug ? `/schools/apply/${slug}` : '#'}
            className='btn btn-primary min-h-11 flex-1'
          >
            <GraduationCap className='h-3.5 w-3.5' aria-hidden />
            Apply
          </Link>
          <Link
            href={slug ? `/schools/${slug}` : '#'}
            className='btn btn-ghost min-h-11 flex-1'
          >
            <Info className='h-3.5 w-3.5' aria-hidden />
            Details
          </Link>
        </div>
      </div>
    </article>
  )
}

export default SchoolCard
