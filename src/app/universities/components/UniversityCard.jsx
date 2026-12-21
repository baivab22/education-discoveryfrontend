'use client'

import React from 'react'
import { MapPin, Info, GraduationCap } from 'lucide-react'
import { motion } from 'framer-motion'
import UniversityRankings from '@/components/UniversityRankings'
import Link from 'next/link'

const UniversityCard = ({ university }) => {
  const {
    fullname,
    city,
    state,
    slug,
    featured_image,
    logo: logoProp,
    type_of_institute
  } = university

  const logo = logoProp || '/images/collegepaila-mark.png'

  const location = [city, state].filter(Boolean).join(', ')
  const image = featured_image || '/images/cover-placeholder.svg'

  return (
    <motion.article
      whileHover={{ y: -3 }}
      className='group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-card shadow-card transition-all duration-200 hover:border-brand/30 hover:shadow-lift'
    >
      {/* Banner / Featured Image */}
      <div className='relative aspect-[16/9] w-full overflow-hidden bg-sand'>
        <img
          src={image}
          className='h-full w-full object-cover transition-transform duration-700 ease-soft group-hover:scale-[1.04]'
          alt={fullname}
          onError={(e) => {
            e.target.onerror = null
            e.target.src = 'https://placehold.co/600x400?text=No+Image'
          }}
        />
        <div className='absolute inset-0 bg-gradient-to-t from-ink/45 via-ink/5 to-transparent opacity-70' />

        <div className='absolute left-3 top-3 flex gap-2'>
          <div className='rounded-full bg-paper/95 px-3 py-1 text-xs font-semibold text-brand shadow-sm backdrop-blur-sm'>
            {type_of_institute || 'University'}
          </div>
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
            <h3 className='mb-1 line-clamp-2 font-display text-lg font-semibold leading-snug text-ink'>
              <Link
                href={slug ? `/universities/${slug}` : '/universities'}
                className='transition-colors hover:text-brand focus-visible:text-brand'
              >
                {fullname}
              </Link>
            </h3>
            <UniversityRankings
              university={university}
              className='mb-2'
              chipClassName='text-xs'
            />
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

        {/* Action Buttons */}
        <div className='mt-auto flex items-center gap-2 border-t border-line pt-4'>
          <Link
            href={slug ? `/universities/${slug}#programs` : '/universities'}
            className='btn btn-primary min-h-11 flex-1'
          >
            <GraduationCap className='h-3.5 w-3.5' aria-hidden />
            Programs
          </Link>

          <Link
            href={slug ? `/universities/${slug}` : '/universities'}
            className='btn btn-ghost min-h-11 flex-1'
          >
            <Info className='h-3.5 w-3.5' aria-hidden />
            Details
          </Link>
        </div>
      </div>
    </motion.article>
  )
}

export default UniversityCard
