'use client'

import { useState, useEffect, useMemo } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { MapPin, Heart, BadgeCheck } from 'lucide-react'
import { useSelector } from 'react-redux'
import { useToast } from '@/hooks/use-toast'
import { authFetch } from '@/app/utils/authFetch'

const ConsultancyCard = ({ consultancy }) => {
  const { toast } = useToast()
  const user = useSelector((state) => state.user.data)
  const [isInWishlist, setIsInWishlist] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const consultancyId = consultancy?.id
  const slug = consultancy?.slug
  const destinations = (() => {
    try {
      return typeof consultancy.destination === 'string'
        ? JSON.parse(consultancy.destination || '[]')
        : consultancy.destination || []
    } catch {
      return []
    }
  })()
  const address = (() => {
    try {
      return typeof consultancy.address === 'string'
        ? JSON.parse(consultancy.address || '{}')
        : consultancy.address || {}
    } catch {
      return {}
    }
  })()
  const locationText = [address.street, address.city].filter(Boolean).join(', ')
  const description = consultancy?.description?.replace(/<[^>]*>/g, '') || ''
  const logo = consultancy?.logo
  const image = consultancy?.featured_image || ''
  const isPinned = consultancy?.pinned === 1

  const isStudent = useMemo(() => {
    if (!user?.role) return false
    try {
      const roles =
        typeof user.role === 'string' ? JSON.parse(user.role) : user.role
      return !!roles?.student
    } catch {
      return false
    }
  }, [user?.role])

  useEffect(() => {
    if (user?.id && consultancyId) {
      checkWishlistStatus()
    }
  }, [user?.id, consultancyId])

  const checkWishlistStatus = async () => {
    try {
      const response = await authFetch(
        `${process.env.baseUrl}/wishlist?user_id=${user.id}`,
        { method: 'GET', headers: { 'Content-Type': 'application/json' } }
      )
      if (!response.ok) return
      const data = await response.json()
      const inList = (data.items || []).some(
        (item) => item.consultancy?.id === consultancyId
      )
      setIsInWishlist(inList)
    } catch {
      setIsInWishlist(false)
    }
  }

  const handleWishlistToggle = async (e) => {
    e.stopPropagation()
    e.preventDefault()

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
        body: JSON.stringify({
          consultancy_id: consultancyId,
          user_id: user.id
        })
      })
      if (!response.ok) throw new Error('Wishlist request failed')

      setIsInWishlist(!isInWishlist)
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
    <Link
      href={slug ? `/consultancy/${slug}` : '#'}
      className='group relative block h-full rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2'
    >
      <article className='flex h-full flex-col overflow-hidden rounded-xl border border-line bg-card shadow-card transition-all duration-200 group-hover:-translate-y-1 group-hover:border-brand/30 group-hover:shadow-lift'>
        {/* Image — fixed 16:9 aspect ratio so image never stretches */}
        <div className='relative aspect-[16/9] w-full overflow-hidden bg-sand'>
          <Image
            src={image || 'https://placehold.co/600x400?text=Consultancy'}
            alt={consultancy?.title || 'Consultancy'}
            fill
            className='object-cover transition-transform duration-700 ease-soft group-hover:scale-[1.04]'
            sizes='(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw'
          />
          <div className='pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/55 via-ink/5 to-transparent opacity-70' />

          {/* Wishlist Button */}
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
                  onClick={(e) => {
                    e.preventDefault() // Link wrapper might catch click otherwise
                    handleWishlistToggle(e)
                  }}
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

          {isPinned && (
            <span className='absolute left-3 top-3 z-10 bg-paper/95 px-2 py-1 text-[9px] font-semibold uppercase tracking-[0.14em] text-brand backdrop-blur-sm'>
              Featured
            </span>
          )}
        </div>

        {/* Content */}
        <div className='flex min-w-0 flex-1 flex-col p-5'>
          <div className='mb-4 flex items-start gap-3'>
            {logo && (
              <div className='relative flex h-10 w-10 flex-shrink-0 items-center justify-center overflow-hidden border border-line bg-paper'>
                <Image src={logo} alt='' fill className='object-contain p-1' />
              </div>
            )}
            <div className='min-w-0 flex-1'>
              <h2 className='mb-1 flex items-center gap-1.5 line-clamp-2 font-serif text-[18px] leading-[1.25] tracking-[-0.01em] text-ink transition-colors group-hover:text-brand'>
                {consultancy?.title || 'Consultancy'}
                {consultancy?.is_verified && (
                  <BadgeCheck
                    className='h-4 w-4 flex-shrink-0 text-brand'
                    aria-label='Verified'
                  />
                )}
              </h2>
              {locationText && (
                <div className='flex min-w-0 items-center gap-1.5 text-[11px] font-medium text-muted-foreground'>
                  <MapPin
                    className='h-3 w-3 flex-shrink-0 text-brand'
                    aria-hidden
                  />
                  <span className='truncate'>{locationText}</span>
                </div>
              )}
            </div>
          </div>

          {description && (
            <p className='mb-4 line-clamp-2 text-[12.5px] leading-relaxed text-muted-foreground'>
              {description}
            </p>
          )}

          <div className='mt-auto space-y-4'>
            {destinations.length > 0 && (
              <div className='flex flex-wrap gap-1.5 border-t border-line pt-4'>
                {destinations.slice(0, 3).map((d, i) => (
                  <span
                    key={i}
                    className='inline-flex border border-line bg-sand px-2 py-0.5 text-[9.5px] font-semibold uppercase tracking-[0.08em] text-ink/70'
                  >
                    {typeof d === 'string' ? d : d.country}
                  </span>
                ))}
                {destinations.length > 3 && (
                  <span className='inline-flex border border-line bg-sand px-2 py-0.5 text-[9.5px] font-semibold text-brand'>
                    +{destinations.length - 3}
                  </span>
                )}
              </div>
            )}
            {isStudent && slug && (
              <Link
                href={`/consultancy/apply/${slug}`}
                onClick={(e) => e.stopPropagation()}
                className='btn btn-primary h-9 w-full text-[10px]'
              >
                Apply now
              </Link>
            )}
          </div>
        </div>
      </article>
    </Link>
  )
}

export default ConsultancyCard
