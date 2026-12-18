'use client'

import { useMemo, useState } from 'react'
import { BookOpen, Layers3, Search, Sparkles } from 'lucide-react'
import Breadcrumbs from './Breadcrumbs'
import BrowseGrid from './BrowseGrid'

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

      <div className='mb-10 max-w-3xl'>
        <span className='inline-flex items-center gap-1.5 rounded-full bg-[#1E7167]/5 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#1E7167]'>
          <Sparkles size={12} aria-hidden />
          Structured for students
        </span>
        <h1 className='mt-4 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl'>
          Study materials, <span className='text-[#1E7167]'>step by step</span>
        </h1>
        <p className='mt-3 text-sm leading-relaxed text-gray-500 sm:text-base'>
          Pick your level, then your course, then a semester or year. Every
          section collects its notes, syllabus and other resources in one place.
        </p>
      </div>

      <div className='mb-8 grid grid-cols-3 gap-3'>
        {[
          { label: 'Levels', value: totals.levels, icon: Layers3 },
          { label: 'Courses', value: totals.courses, icon: BookOpen },
          { label: 'Resources', value: totals.materials, icon: Sparkles }
        ].map(({ label, value, icon: Icon }) => (
          <div
            key={label}
            className='rounded-2xl border border-gray-100 bg-white px-4 py-4 shadow-sm'
          >
            <Icon size={16} className='text-[#1E7167]' aria-hidden />
            <div className='mt-2 text-xl font-extrabold text-gray-900'>{value}</div>
            <div className='text-[10px] font-bold uppercase tracking-wider text-gray-400'>
              {label}
            </div>
          </div>
        ))}
      </div>

      <div className='relative mb-6 max-w-md'>
        <Search
          size={16}
          className='absolute left-4 top-1/2 -translate-y-1/2 text-gray-400'
          aria-hidden
        />
        <input
          type='search'
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder='Find a level, e.g. Bachelor or Class 12'
          aria-label='Find a level'
          className='w-full rounded-xl border border-gray-200 bg-white py-3 pl-10 pr-4 text-sm text-gray-800 outline-none transition focus:border-[#1E7167]/40 focus:ring-2 focus:ring-[#1E7167]/10'
        />
      </div>

      <div className='mb-4 flex items-center justify-between'>
        <h2 className='text-lg font-bold text-gray-900'>Choose your level</h2>
        <span className='text-xs font-semibold text-gray-400'>
          {levels.length} {levels.length === 1 ? 'level' : 'levels'}
        </span>
      </div>

      <BrowseGrid
        items={levels}
        type='level'
        basePath='/materials'
        emptyMessage={query ? 'No levels match your search.' : 'No levels have been added yet.'}
      />
    </main>
  )
}
