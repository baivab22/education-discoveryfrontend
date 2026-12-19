'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Search, X } from 'lucide-react'

export default function BrowserHome({ tree = [] }) {
  const [query, setQuery] = useState('')

  const levels = useMemo(() => {
    const term = query.trim().toLowerCase()
    if (!term) return tree
    return tree.filter((level) =>
      `${level.title} ${level.description || ''}`.toLowerCase().includes(term)
    )
  }, [tree, query])

  return (
    <main className='mx-auto max-w-6xl px-5 pb-24 pt-6 sm:px-8'>
      <header className='mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
        <h1 className='text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl'>
          Study materials
        </h1>
        <div className='relative w-full sm:max-w-sm'>
          <Search
            size={16}
            className='absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400'
            aria-hidden
          />
          <input
            type='search'
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder='Search classes'
            aria-label='Search classes'
            className='w-full rounded-xl border border-gray-200 bg-white py-2.5 pl-10 pr-10 text-sm text-gray-800 outline-none transition focus:border-[#1E7167]/40 focus:ring-2 focus:ring-[#1E7167]/10'
          />
          {query ? (
            <button
              type='button'
              onClick={() => setQuery('')}
              aria-label='Clear search'
              className='absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600'
            >
              <X size={15} aria-hidden />
            </button>
          ) : null}
        </div>
      </header>

      <div className='mb-3'>
        <h2 className='text-lg font-bold text-gray-900'>Classes</h2>
      </div>

      {levels.length ? (
        <div className='divide-y divide-gray-100 border-y border-gray-100'>
          {levels.map((level) => (
            <Link
              key={level.slug || level.id}
              href={`/materials/${encodeURIComponent(level.slug)}`}
              className='group flex items-center justify-between gap-4 py-4 text-sm font-semibold text-gray-800 transition-colors hover:text-[#1E7167]'
            >
              <span>{level.title}</span>
              <ArrowRight
                size={16}
                className='shrink-0 text-gray-300 transition-transform group-hover:translate-x-1 group-hover:text-[#1E7167]'
                aria-hidden
              />
            </Link>
          ))}
        </div>
      ) : (
        <p className='border-y border-gray-100 py-8 text-center text-sm text-gray-500'>
          {query
            ? 'No classes match your search.'
            : 'No classes have been added yet.'}
        </p>
      )}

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
