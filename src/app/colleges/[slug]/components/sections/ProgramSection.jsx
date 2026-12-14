'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, GraduationCap, Search } from 'lucide-react'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogTitle
} from '@/ui/shadcn/dialog'
import { Input } from '@/ui/shadcn/input'

const ProgramSection = ({ college }) => {
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const programs = Array.isArray(college?.collegePrograms)
    ? college.collegePrograms
    : []
  const displayedPrograms = programs.slice(0, 4)

  const filteredPrograms = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    if (!query) return programs
    return programs.filter((item) =>
      item?.program?.title?.toLowerCase().includes(query)
    )
  }, [programs, searchQuery])

  if (programs.length === 0) return null

  const getProgramHref = (item) => `/programs/${item?.program?.slug || ''}`
  const getApplyHref = (item) =>
    `/colleges/apply/${college?.slug || ''}/${item?.id || ''}`

  return (
    <section className='border border-line bg-card p-5 sm:p-7'>
      <div className='flex flex-wrap items-end justify-between gap-4'>
        <div>
          <p className='eyebrow'>Find your course</p>
          <h2 className='mt-2 font-display text-xl font-semibold tracking-[-0.025em] text-ink sm:text-2xl'>
            Programs offered
          </h2>
        </div>
        <span className='border border-line bg-paper px-3 py-2 text-xs font-semibold text-muted-foreground'>
          {programs.length} {programs.length === 1 ? 'program' : 'programs'}
        </span>
      </div>

      <div className='mt-5 grid gap-3 sm:grid-cols-2'>
        {displayedPrograms.map((item, index) => (
          <article
            key={item.id || index}
            className='flex min-h-[148px] flex-col border border-line bg-paper p-4 transition-colors hover:border-brand/50 sm:p-5'
          >
            <div className='flex items-start gap-3'>
              <span className='grid h-10 w-10 shrink-0 place-items-center bg-brand/10 text-brand'>
                <GraduationCap className='h-5 w-5' aria-hidden />
              </span>
              <div className='min-w-0 flex-1'>
                <p className='text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground'>
                  Program {String(index + 1).padStart(2, '0')}
                </p>
                <Link
                  href={getProgramHref(item)}
                  className='mt-1 block text-base font-semibold leading-6 text-ink transition-colors hover:text-brand'
                >
                  {item?.program?.title || 'Program details'}
                </Link>
              </div>
            </div>

            <Link
              href={getApplyHref(item)}
              className='mt-auto inline-flex min-h-10 items-center gap-2 pt-4 text-sm font-semibold text-brand transition-colors hover:text-brand-dark'
            >
              Enquire about this program
              <ArrowRight className='h-4 w-4' aria-hidden />
            </Link>
          </article>
        ))}
      </div>

      {programs.length > 4 && (
        <div className='mt-5 border-t border-line pt-4'>
          <button
            type='button'
            onClick={() => setIsDialogOpen(true)}
            className='inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-brand transition-colors hover:text-brand-dark'
          >
            View all {programs.length} programs
            <ArrowRight className='h-4 w-4' aria-hidden />
          </button>
        </div>
      )}

      <Dialog
        isOpen={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        className='max-w-2xl'
      >
        <DialogHeader>
          <DialogTitle>Programs offered</DialogTitle>
          <DialogClose onClick={() => setIsDialogOpen(false)} />
        </DialogHeader>
        <DialogContent className='p-5 sm:p-6'>
          <label className='relative mb-4 block'>
            <span className='sr-only'>Search programs</span>
            <Search
              className='absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground'
              aria-hidden
            />
            <Input
              placeholder='Search programs'
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              className='h-11 pl-10'
            />
          </label>

          <div className='max-h-[55vh] space-y-2 overflow-y-auto pr-1'>
            {filteredPrograms.length > 0 ? (
              filteredPrograms.map((item, index) => (
                <article
                  key={item.id || index}
                  className='flex flex-wrap items-center justify-between gap-3 border border-line bg-paper p-3 sm:px-4'
                >
                  <Link
                    href={getProgramHref(item)}
                    className='min-h-10 min-w-0 flex-1 py-2 text-sm font-semibold text-ink hover:text-brand'
                  >
                    {item?.program?.title || 'Program details'}
                  </Link>
                  <Link
                    href={getApplyHref(item)}
                    className='btn btn-primary min-h-10 px-3 text-xs'
                  >
                    Enquire
                  </Link>
                </article>
              ))
            ) : (
              <p className='py-10 text-center text-sm text-muted-foreground'>
                No programs match that search.
              </p>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </section>
  )
}

export default ProgramSection
