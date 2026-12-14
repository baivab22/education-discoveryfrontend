'use client'

import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

const DegreeCard = ({ degree }) => {
  const slug = degree.slug ?? degree.slug
  const isProgramShape = !!degree.programlevel || !!degree.programfaculty

  return (
    <Link href={`/degree/${slug}`} className='group block h-full'>
      <article className='flex h-full flex-col overflow-hidden rounded-xl border border-line bg-card shadow-card transition-all duration-200 group-hover:-translate-y-1 group-hover:border-brand/30 group-hover:shadow-lift'>
        <div className='aspect-[3/2] w-full overflow-hidden bg-sand'>
          <img
            src={
              degree.cover_image ||
              degree.featured_image ||
              '/images/cover-placeholder.svg'
            }
            alt={degree.title}
            className={
              degree.cover_image || degree.featured_image
                ? 'h-full w-full object-cover transition-transform duration-700 ease-soft group-hover:scale-[1.04]'
                : 'h-full w-full object-contain p-8 opacity-40'
            }
          />
        </div>
        <div className='flex flex-1 flex-col p-5'>
          {degree.short_name && (
            <p className='mb-2 text-xs font-semibold text-brand'>
              {degree.short_name}
            </p>
          )}
          <h2 className='line-clamp-2 font-display text-lg font-semibold leading-snug text-ink transition-colors group-hover:text-brand'>
            {degree.title}
          </h2>
          {isProgramShape && (
            <>
              {(degree.programlevel?.title || degree.programfaculty?.title) && (
                <p className='mt-2 text-[12px] leading-relaxed text-muted-foreground'>
                  {[degree.programlevel?.title, degree.programfaculty?.title]
                    .filter(Boolean)
                    .join(' · ')}
                </p>
              )}
              {(degree.duration || degree.credits) && (
                <p className='mt-1 text-xs text-muted-foreground'>
                  {[degree.duration, degree.credits]
                    .filter(Boolean)
                    .join(' · ')}
                </p>
              )}
            </>
          )}
          <div className='mt-auto flex items-center justify-between border-t border-line pt-4'>
            <span className='flex min-h-10 items-center text-sm font-semibold text-ink/80 transition-colors group-hover:text-brand'>
              View degree
            </span>
            <ArrowUpRight
              className='h-3.5 w-3.5 text-muted-foreground/60 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand'
              aria-hidden
            />
          </div>
        </div>
      </article>
    </Link>
  )
}

export default DegreeCard
