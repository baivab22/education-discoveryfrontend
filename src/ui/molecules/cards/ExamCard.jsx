'use client'

import React from 'react'
import { ClipboardCheck, Calendar, ArrowUpRight, Tag } from 'lucide-react'
import { formatDate } from '@/utils/date.util'
import Link from 'next/link'

const ExamCard = ({ exam }) => {
  const isExpired = new Date(exam.closing_date) < new Date()

  return (
    <article className='group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-card shadow-card transition-all duration-200 hover:-translate-y-1 hover:border-brand/30 hover:shadow-lift'>
      {/* Header band */}
      <div className='relative h-24 overflow-hidden border-b border-line bg-sand'>
        <div className='absolute right-4 top-4'>
          <div className='flex h-10 w-10 items-center justify-center border border-line bg-paper text-brand'>
            <ClipboardCheck className='h-5 w-5' aria-hidden />
          </div>
        </div>
        <div className='absolute bottom-3 left-4 flex gap-2'>
          {exam.exam_type && (
            <span className='rounded-full bg-teal px-3 py-1 text-xs font-semibold text-paper'>
              {exam.exam_type}
            </span>
          )}
          {exam.level?.title && (
            <span className='rounded-full bg-brand px-3 py-1 text-xs font-semibold text-paper'>
              {exam.level.title}
            </span>
          )}
        </div>
      </div>

      <div className='flex flex-1 flex-col p-5'>
        <div className='mb-4 flex-1'>
          <h2 className='mb-2 line-clamp-2 font-display text-lg font-semibold leading-snug text-ink transition-colors duration-300 group-hover:text-brand'>
            <Link
              href={`/exams/${exam.slug}`}
              className='focus-visible:text-brand'
            >
              {exam.title}
            </Link>
          </h2>

          {Array.isArray(exam.affiliation) && exam.affiliation.length > 0 && (
            <div className='mt-3 flex items-center gap-2'>
              <div className='flex -space-x-1.5'>
                {exam.affiliation.slice(0, 3).map((uni, idx) => (
                  <div
                    key={idx}
                    className='h-6 w-6 shrink-0 overflow-hidden border border-line bg-paper'
                  >
                    <img
                      src={uni.logo || '/images/default-uni.png'}
                      alt=''
                      className='h-full w-full object-contain p-0.5'
                    />
                  </div>
                ))}
              </div>
              <span className='text-xs font-medium text-muted-foreground'>
                {exam.affiliation[0]?.fullname || exam.affiliation[0]?.name}
                {exam.affiliation.length > 1 &&
                  ` +${exam.affiliation.length - 1} more`}
              </span>
            </div>
          )}
        </div>

        <div className='mt-auto grid grid-cols-2 gap-4 border-t border-line pt-4'>
          <div className='flex flex-col'>
            <span className='mb-1 text-xs font-medium text-muted-foreground'>
              Closing date
            </span>
            <div className='flex items-center gap-1.5'>
              <Calendar
                className='h-3.5 w-3.5 shrink-0 text-muted-foreground'
                aria-hidden
              />
              <span
                className={`text-sm font-semibold ${
                  isExpired ? 'text-destructive' : 'text-ink/80'
                }`}
              >
                {formatDate(exam.closing_date) || 'TBD'}
              </span>
            </div>
          </div>
          <div className='flex flex-col'>
            <span className='mb-1 text-xs font-medium text-muted-foreground'>
              Exam date
            </span>
            <div className='flex items-center gap-1.5'>
              <Tag className='h-3.5 w-3.5 shrink-0 text-brand' aria-hidden />
              <span className='text-sm font-semibold text-brand'>
                {formatDate(exam.exam_date) || 'TBD'}
              </span>
            </div>
          </div>
        </div>

        <div className='mt-4 flex items-center justify-between border-t border-line pt-4'>
          <span className='text-sm font-semibold text-ink/80 transition-colors group-hover:text-brand'>
            View exam details
          </span>
          <ArrowUpRight
            className='h-3.5 w-3.5 text-muted-foreground/60 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand'
            aria-hidden
          />
        </div>
      </div>
    </article>
  )
}

export default ExamCard
