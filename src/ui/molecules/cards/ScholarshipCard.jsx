'use client'

import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Calendar, Award, ArrowUpRight, DollarSign, Clock } from 'lucide-react'

const formatDeadline = (dateString) => {
  if (!dateString) return ''
  return new Date(dateString).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  })
}

const getTimeLeft = (deadline) => {
  if (!deadline) return null
  const now = new Date()
  const end = new Date(deadline)
  const diff = end - now
  const days = Math.ceil(diff / (1000 * 60 * 60 * 24))
  if (days < 0) return 'Expired'
  if (days === 0) return 'Ends today'
  if (days === 1) return 'Ends tomorrow'
  if (days <= 7) return `${days} days left`
  return null
}

const ScholarshipCard = ({ scholarship }) => {
  const deadlineDisplay = formatDeadline(scholarship.applicationDeadline)
  const timeLeft = getTimeLeft(scholarship.applicationDeadline)
  const isExpired = scholarship.applicationDeadline
    ? new Date(scholarship.applicationDeadline) < new Date()
    : false

  const image =
    scholarship.image ||
    scholarship.featured_image ||
    'https://placehold.co/600x400?text=Scholarship'
  const logo = scholarship.logo || scholarship.institute?.logo
  const instituteName =
    scholarship.institute?.name ||
    scholarship.organization ||
    'Educational Institute'

  return (
    <Link
      href={`/scholarship/${scholarship.slug || scholarship.id}`}
      className='group block h-full focus:outline-none'
    >
      <article className='flex h-full flex-col overflow-hidden rounded-xl border border-line bg-card shadow-card transition-all duration-200 group-hover:-translate-y-1 group-hover:border-brand/30 group-hover:shadow-lift'>
        {/* Image Section */}
        <div className='relative aspect-[16/9] w-full overflow-hidden bg-sand'>
          <Image
            src={image}
            alt={scholarship.name}
            fill
            className='object-cover transition-transform duration-700 ease-soft group-hover:scale-[1.04]'
            sizes='(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw'
          />
          <span className='absolute inset-0 bg-gradient-to-t from-ink/55 via-ink/5 to-transparent opacity-70' />

          {/* Status badge */}
          <div className='absolute left-3 top-3 flex gap-2'>
            {isExpired ? (
              <span className='rounded-full bg-paper/95 px-3 py-1 text-xs font-semibold text-destructive shadow-sm backdrop-blur-sm'>
                Expired
              </span>
            ) : timeLeft ? (
              <span className='rounded-full bg-ochre px-3 py-1 text-xs font-semibold text-paper'>
                {timeLeft}
              </span>
            ) : (
              <span className='rounded-full bg-teal px-3 py-1 text-xs font-semibold text-paper'>
                Open
              </span>
            )}
          </div>

          {/* Amount */}
          {scholarship.amount && (
            <div className='absolute bottom-3 right-3'>
              <span className='flex items-center gap-1.5 bg-paper/95 px-2.5 py-1 text-[11px] font-semibold text-ink backdrop-blur-sm'>
                <DollarSign className='h-3 w-3 text-brand' aria-hidden />
                {scholarship.amount}
              </span>
            </div>
          )}
        </div>

        {/* Content Section */}
        <div className='flex flex-1 flex-col p-5'>
          <div className='mb-4 flex items-start gap-3'>
            {logo ? (
              <span className='relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden border border-line bg-paper'>
                <Image src={logo} alt='' fill className='object-contain p-1' />
              </span>
            ) : (
              <span className='flex h-10 w-10 shrink-0 items-center justify-center border border-line bg-sand text-brand'>
                <Award className='h-4 w-4' aria-hidden />
              </span>
            )}
            <div className='min-w-0 flex-1'>
              <h2 className='line-clamp-2 font-serif text-[18px] leading-[1.25] tracking-[-0.01em] text-ink transition-colors group-hover:text-brand'>
                {scholarship.name}
              </h2>
              <p className='mt-1 truncate text-[9.5px] font-semibold uppercase tracking-[0.12em] text-muted-foreground'>
                {instituteName}
              </p>
            </div>
          </div>

          {/* Meta */}
          <div className='mt-1 grid grid-cols-2 gap-3 border-t border-line py-4'>
            <div className='flex items-center gap-2.5'>
              <Calendar
                className='h-3.5 w-3.5 shrink-0 text-brand'
                aria-hidden
              />
              <div className='flex min-w-0 flex-col'>
                <span className='text-[8.5px] font-semibold uppercase tracking-[0.12em] text-muted-foreground'>
                  Deadline
                </span>
                <span
                  className={`truncate text-[11.5px] font-semibold ${
                    isExpired ? 'text-destructive' : 'text-ink/80'
                  }`}
                >
                  {deadlineDisplay || 'N/A'}
                </span>
              </div>
            </div>

            <div className='flex items-center gap-2.5'>
              <Clock className='h-3.5 w-3.5 shrink-0 text-brand' aria-hidden />
              <div className='flex min-w-0 flex-col'>
                <span className='text-[8.5px] font-semibold uppercase tracking-[0.12em] text-muted-foreground'>
                  Level
                </span>
                <span className='truncate text-[11.5px] font-semibold text-ink/80'>
                  {scholarship.level || 'All levels'}
                </span>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className='mt-auto flex items-center justify-between gap-4 border-t border-line pt-4'>
            <span className='inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-ink/70 transition-colors group-hover:text-brand'>
              View details
              <ArrowUpRight
                className='h-3 w-3 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5'
                aria-hidden
              />
            </span>

            {!isExpired && (
              <button
                className='btn btn-primary h-8 px-3 text-[10px]'
                onClick={(e) => {
                  e.preventDefault()
                  window.location.href = `/scholarship/apply/${scholarship.slug || scholarship.id}`
                }}
              >
                Apply
              </button>
            )}
          </div>
        </div>
      </article>
    </Link>
  )
}

export default ScholarshipCard
