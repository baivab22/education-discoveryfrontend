'use client'

import React from 'react'
import { ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
import { formatDate } from '@/utils/date.util'

/**
 * Reusable blog card. Accepts either a `blog` object or flat props.
 */
const BlogCard = ({
  blog: blogProp,
  image: imageProp,
  date: dateProp,
  title: titleProp,
  description: descriptionProp,
  slug: slugProp
}) => {
  const slug = blogProp?.slug ?? slugProp
  const image =
    blogProp?.featuredImage ??
    blogProp?.featured_image ??
    imageProp ??
    '/images/cover-placeholder.svg'
  const title = blogProp?.title ?? titleProp ?? ''
  const description = blogProp?.description ?? descriptionProp ?? ''

  // Use the utility to format the date
  const rawDate =
    blogProp?.createdAt ?? blogProp?.created_at ?? blogProp?.date ?? dateProp
  const date =
    rawDate && rawDate !== dateProp ? formatDate(rawDate) : dateProp || ''

  return (
    <article className='group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-card shadow-card transition-all duration-200 hover:-translate-y-1 hover:border-brand/30 hover:shadow-lift'>
      <div className='relative aspect-video overflow-hidden bg-sand'>
        <img
          src={image}
          alt={`${title} thumbnail`}
          className='h-full w-full object-cover grayscale-[20%] transition-all duration-700 ease-soft group-hover:scale-[1.04] group-hover:grayscale-0'
        />
      </div>

      <div className='flex flex-grow flex-col p-5'>
        <div className='mb-3 flex items-center justify-between gap-3'>
          <span className='text-xs font-semibold text-brand'>Journal</span>
          {date && (
            <span className='text-xs font-medium text-muted-foreground'>
              {date}
            </span>
          )}
        </div>

        <h2 className='mb-2 line-clamp-2 font-display text-lg font-semibold leading-snug text-ink transition-colors group-hover:text-brand'>
          {title}
        </h2>

        <p className='mb-4 line-clamp-3 flex-grow text-sm leading-relaxed text-muted-foreground'>
          {description}
        </p>

        <div className='mt-auto flex items-center justify-between border-t border-line pt-4'>
          <Link
            href={`/blogs/${slug}`}
            className='inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-ink/80 transition-colors hover:text-brand'
          >
            Read article
            <ArrowUpRight size={13} aria-hidden />
          </Link>
        </div>
      </div>
    </article>
  )
}

export default BlogCard
