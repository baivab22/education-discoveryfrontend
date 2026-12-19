'use client'

import { useMemo, useState } from 'react'
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  Layers3,
  Search,
  Sparkles,
  X
} from 'lucide-react'
import Breadcrumbs from './Breadcrumbs'
import BrowseGrid from './BrowseGrid'

const HOW_IT_WORKS = [
  { step: '1', label: 'Level', hint: 'Class 12, Bachelor…', icon: Layers3 },
  { step: '2', label: 'Course', hint: 'BSc CSIT, BBS…', icon: BookOpen },
  { step: '3', label: 'Semester', hint: 'Sem 1, Year 2…', icon: CalendarDays },
  { step: '4', label: 'Resources', hint: 'Notes, syllabus, QP', icon: Sparkles }
]

export default function BrowserHome({ tree = [], breadcrumb = [] }) {
  const [query, setQuery] = useState('')

  const levels = useMemo(() => {
    const term = query.trim().toLowerCase()
    if (!term) return tree
    return tree.filter((level) =>
      `${level.title} ${level.description || ''}`.toLowerCase().includes(term)
    )
  }, [tree, query])

  const totals = useMemo(
    () =>
      tree.reduce(
        (acc, level) => {
          acc.levels += 1
          acc.courses += level.children?.length || 0
          acc.materials += level.counts?.materials || 0
          return acc
        },
        { levels: 0, courses: 0, materials: 0 }
      ),
    [tree]
  )

  return (
    <main className='mx-auto max-w-6xl px-5 pb-24 pt-10 sm:px-8'>
      <Breadcrumbs breadcrumb={breadcrumb} />

      {/* Hero */}
      <section className='overflow-hidden rounded-3xl border border-[#1E7167]/10 bg-gradient-to-br from-[#1E7167]/[0.07] via-white to-white px-6 py-9 sm:px-10 sm:py-12'>
        <span className='inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#1E7167] shadow-sm'>
          <Sparkles size={12} aria-hidden />
          Free for every student
        </span>

        <h1 className='mt-4 max-w-2xl text-3xl font-extrabold leading-tight tracking-tight text-gray-900 sm:text-4xl'>
          Every note, syllabus and question paper —{' '}
          <span className='text-[#1E7167]'>in one place</span>
        </h1>
        <p className='mt-3 max-w-xl text-sm leading-relaxed text-gray-500 sm:text-base'>
          Pick your level, then your course, then a semester. Open any resource
          instantly — no locks, no waiting.
        </p>

        <div className='relative mt-6 max-w-lg'>
          <Search
            size={18}
            className='absolute left-4 top-1/2 -translate-y-1/2 text-gray-400'
            aria-hidden
          />
          <input
            type='search'
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder='Find your level — e.g. Bachelor or Class 12'
            aria-label='Find a level'
            className='w-full rounded-2xl border border-gray-200 bg-white py-3.5 pl-11 pr-11 text-sm text-gray-800 shadow-sm outline-none transition focus:border-[#1E7167]/40 focus:ring-4 focus:ring-[#1E7167]/10'
          />
          {query ? (
            <button
              type='button'
              onClick={() => setQuery('')}
              aria-label='Clear search'
              className='absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600'
            >
              <X size={15} aria-hidden />
            </button>
          ) : null}
        </div>

        <dl className='mt-8 grid grid-cols-3 gap-3 sm:max-w-md'>
          {[
            { label: 'Levels', value: totals.levels },
            { label: 'Courses', value: totals.courses },
            { label: 'Resources', value: totals.materials }
          ].map(({ label, value }) => (
            <div
              key={label}
              className='rounded-2xl border border-white bg-white/80 px-4 py-3 shadow-sm backdrop-blur'
            >
              <dd className='text-xl font-extrabold text-gray-900'>{value}</dd>
              <dt className='text-[10px] font-bold uppercase tracking-wider text-gray-400'>
                {label}
              </dt>
            </div>
          ))}
        </dl>
      </section>

      {/* How it works */}
      <section
        aria-label='How it works'
        className='mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4'
      >
        {HOW_IT_WORKS.map(({ step, label, hint, icon: Icon }, index) => (
          <div
            key={label}
            className='relative rounded-2xl border border-gray-100 bg-white px-4 py-4 shadow-sm'
          >
            <div className='flex items-center gap-2'>
              <span className='flex h-6 w-6 items-center justify-center rounded-full bg-[#1E7167] text-[10px] font-bold text-white'>
                {step}
              </span>
              <Icon size={15} className='text-[#1E7167]' aria-hidden />
            </div>
            <p className='mt-2 text-sm font-bold text-gray-900'>{label}</p>
            <p className='text-[11px] text-gray-400'>{hint}</p>
            {index < HOW_IT_WORKS.length - 1 ? (
              <ArrowRight
                size={14}
                className='absolute -right-2 top-1/2 hidden -translate-y-1/2 text-gray-300 sm:block'
                aria-hidden
              />
            ) : null}
          </div>
        ))}
      </section>

      {/* Levels */}
      <div className='mb-4 mt-10 flex items-center justify-between'>
        <h2 className='text-lg font-bold text-gray-900'>Choose your level</h2>
        <span className='text-xs font-semibold text-gray-400'>
          {levels.length} {levels.length === 1 ? 'level' : 'levels'}
        </span>
      </div>

      <BrowseGrid
        items={levels}
        type='level'
        basePath='/materials'
        emptyMessage={
          query ? 'No levels match your search.' : 'No levels have been added yet.'
        }
      />

      {query && !levels.length ? (
        <div className='mt-4 text-center'>
          <button
            type='button'
            onClick={() => setQuery('')}
            className='rounded-lg bg-[#1E7167] px-4 py-2 text-xs font-bold text-white transition-all hover:bg-[#175A52] active:scale-95'
          >
            Clear search
          </button>
        </div>
      ) : null}
    </main>
  )
}
