'use client'

import Link from 'next/link'
import { ArrowUpRight, Building2, Clock } from 'lucide-react'

const ProgramCard = ({ program }) => {
  const slug = program.slug
  const universityNames = program.universities
    ?.map((university) => university.short_name || university.fullname)
    .filter(Boolean)
    .join(', ')

  return (
    <Link href={`/programs/${slug}`} className='group block h-full'>
      <article className='flex h-full flex-col overflow-hidden rounded-xl border border-line bg-card shadow-card transition-all duration-200 hover:-translate-y-1 hover:border-brand/30 hover:shadow-lift'>
        <div className='relative aspect-[16/9] overflow-hidden bg-sand'>
          <img
            src={
              program.cover_image ||
              program.featured_image ||
              '/images/cover-placeholder.svg'
            }
            alt={program.title || 'Program'}
            className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] ${
              program.cover_image || program.featured_image
                ? ''
                : 'p-12 opacity-50'
            }`}
          />
          {program.programlevel?.title && (
            <span className='absolute left-4 top-4 rounded-full border border-white/70 bg-white/95 px-3 py-1 text-xs font-semibold text-ink shadow-sm'>
              {program.programlevel.title}
            </span>
          )}
        </div>

        <div className='flex flex-1 flex-col p-5'>
          {program.degrees?.length > 0 && (
            <p className='mb-2 text-xs font-semibold text-brand'>
              {program.degrees
                .map((degree) => degree.short_name || degree.title)
                .filter(Boolean)
                .join(' · ')}
            </p>
          )}
          <h2 className='line-clamp-2 font-display text-lg font-semibold leading-snug text-ink transition-colors group-hover:text-brand'>
            {program.title}
          </h2>

          <div className='mt-4 space-y-2 text-sm text-muted-foreground'>
            {universityNames && (
              <p className='flex items-center gap-2'>
                <Building2
                  className='h-4 w-4 shrink-0 text-brand'
                  aria-hidden
                />
                <span className='line-clamp-1'>{universityNames}</span>
              </p>
            )}
            {program.duration && (
              <p className='flex items-center gap-2'>
                <Clock className='h-4 w-4 shrink-0 text-brand' aria-hidden />
                <span>{program.duration}</span>
              </p>
            )}
          </div>

          <span className='mt-auto flex items-center justify-between border-t border-line pt-4 text-sm font-semibold text-brand'>
            Explore program
            <ArrowUpRight
              className='h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5'
              aria-hidden
            />
          </span>
        </div>
      </article>
    </Link>
  )
}

export default ProgramCard
