'use client'

import { useState } from 'react'
import { Heart, Info, GraduationCap, MapPin } from 'lucide-react'
import { useToast } from '@/hooks/use-toast'
import { useSelector } from 'react-redux'
import { authFetch } from '@/app/utils/authFetch'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'

const UniversityCard = ({
  name,
  location,
  collegeId,
  isWishlistPage = false,
  slug,
  collegeImage,
  wishlistCollegeIds,
  onWishlistUpdate,
  instituteType
}) => {
  const { toast } = useToast()
  const user = useSelector((state) => state.user.data)
  const router = useRouter()

  const isInWishlist = wishlistCollegeIds
    ? wishlistCollegeIds.has(collegeId)
    : isWishlistPage

  const [isLoading, setIsLoading] = useState(false)

  const handleWishlistToggle = async (e) => {
    e.stopPropagation()
    if (!user) {
      toast({
        title: 'Authentication Required',
        description: 'Please sign in to manage your wishlist',
        variant: 'destructive'
      })
      return
    }

    setIsLoading(true)
    try {
      const method = isWishlistPage || isInWishlist ? 'DELETE' : 'POST'
      const response = await authFetch(`${process.env.baseUrl}/wishlist`, {
        method,
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ college_id: collegeId, user_id: user.id })
      })

      if (!response.ok) {
        throw new Error(`HTTP Error! Status: ${response.status}`)
      }

      if (onWishlistUpdate && wishlistCollegeIds) {
        const newSet = new Set(wishlistCollegeIds)
        if (method === 'DELETE') {
          newSet.delete(collegeId)
        } else {
          newSet.add(collegeId)
        }
        onWishlistUpdate(newSet)
      }

      toast({
        title: 'Success',
        description:
          method === 'DELETE'
            ? 'Successfully removed from wishlist'
            : 'Successfully added to wishlist'
      })
    } catch (error) {
      console.error('Error updating wishlist:', error)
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
    <motion.div
      whileHover={{ y: -4 }}
      onClick={() => router.push(`/colleges/${slug}`)}
      className='group flex h-full cursor-pointer flex-col overflow-hidden border border-line bg-card shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-brand/40'
    >
      <div className='relative aspect-[16/10] overflow-hidden bg-sand'>
        <img
          src={collegeImage || '/images/cover-placeholder.svg'}
          className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-500'
          alt={name}
        />
        <div className='absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent'></div>

        <div className='absolute top-3 left-3 flex gap-2'>
          <div className='border border-line bg-paper px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-brand'>
            {instituteType || 'College'}
          </div>
        </div>

        <div className='absolute top-3 right-3'>
          {user && (
            <button
              onClick={handleWishlistToggle}
              disabled={isLoading}
              className='inline-flex h-10 w-10 items-center justify-center border border-line bg-paper/95 text-ink transition-colors hover:border-brand hover:text-brand'
              aria-label={
                isInWishlist ? 'Remove from wishlist' : 'Add to wishlist'
              }
              aria-pressed={isInWishlist}
            >
              <Heart
                className={`w-4 h-4 transition-all ${
                  isInWishlist
                    ? 'fill-red-500 text-red-500 scale-110'
                    : 'text-gray-600 group-hover/heart:scale-110'
                }`}
              />
            </button>
          )}
        </div>

        <div className='absolute bottom-3 left-4 right-4'>
          <div className='flex items-center gap-1 text-white/90 text-xs font-medium'>
            <MapPin className='w-3 h-3 text-blue-400' />
            <span className='line-clamp-1'>{location}</span>
          </div>
        </div>
      </div>

      <div className='flex flex-1 flex-col p-4 sm:p-5'>
        <h3 className='mb-4 line-clamp-2 min-h-[2.75rem] font-display text-base font-semibold leading-snug text-ink transition-colors group-hover:text-brand'>
          {name}
        </h3>

        <div className='mt-auto flex items-center gap-2 border-t border-line pt-4'>
          <button
            onClick={(e) => {
              e.stopPropagation()
              router.push(`/colleges/${slug}`)
            }}
            className='btn btn-outline min-h-11 flex-1 gap-1.5 px-2 text-xs'
          >
            <Info className='w-3.5 h-3.5' />
            Details
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation()
              router.push(`/colleges/apply/${slug}`)
            }}
            className='btn btn-primary min-h-11 flex-1 gap-1.5 px-2 text-xs'
          >
            <GraduationCap className='w-3.5 h-3.5' />
            Apply Now
          </button>
        </div>
      </div>
    </motion.div>
  )
}

export default UniversityCard
