'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Search } from 'lucide-react'
import Breadcrumbs from './Breadcrumbs'
import MaterialRow from './MaterialRow'

const matches = (material, term) =>
  !term ||
  `${material.title} ${material.description || ''}`.toLowerCase().includes(term)

export default function BrowseContent({ node, breadcrumb = [] }) {
  const [query, setQuery] = useState('')
  const [typeFilter, setTypeFilter] = useState('all')

  const kind = node?.kind || node?.type || 'root'
  const title = breadcrumb[breadcrumb.length - 1]?.title || 'Study materials'

  const groups = useMemo(() => node?.groups || [], [node])

  const typeOptions = useMemo(
    () => [
      { slug: 'all', label: 'All resources' },
      ...groups.map((group) => ({
        slug: group.slug,
        label: group.label
      }))
    ],
    [groups]
  )

  const visibleGroups = useMemo(() => {
    const term = query.trim().toLowerCase()
    return groups
      .filter((group) => typeFilter === 'all' || group.slug === typeFilter)
      .map((group) => ({
        ...group,
        materials: group.materials.filter((material) => matches(material, term))
      }))
      .filter((group) => group.materials.length > 0)
  }, [groups, typeFilter, query])

  const hasGroups = groups.length > 0
  const children = node?.children || []
  const basePath = node?.path ? `/materials/${node.path}` : '/materials'
  const childHeading =
    kind === 'level'
      ? 'Subjects'
      : kind === 'course'
        ? 'Semester / year'
        : 'Sections'

  return (
    <main className='mx-auto max-w-5xl px-5 pb-24 pt-6 sm:px-8'>
      <Breadcrumbs breadcrumb={breadcrumb} />

      <header className='mb-6'>
        <h1 className='text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl'>
          {title}
        </h1>
      </header>

      {children.length ? (
        <section aria-label={childHeading}>
          <h2 className='mb-3 text-lg font-bold text-gray-900'>
            {childHeading}
          </h2>
          <div className='divide-y divide-gray-100 border-y border-gray-100'>
            {children.map((child) => (
              <Link
                key={child.slug || child.id}
                href={`${basePath}/${encodeURIComponent(child.slug)}`}
                className='group flex items-center justify-between gap-4 py-4 text-sm font-semibold text-gray-800 transition-colors hover:text-[#1E7167]'
              >
                <span>{child.title}</span>
                <ArrowRight
                  size={16}
                  className='shrink-0 text-gray-300 transition-transform group-hover:translate-x-1 group-hover:text-[#1E7167]'
                  aria-hidden
                />
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      {hasGroups ? (
        <section
          className={children.length ? 'mt-8' : ''}
          aria-labelledby='browse-resources'
        >
          <h2
            id='browse-resources'
            className='mb-4 text-lg font-bold text-gray-900'
          >
            Resources
          </h2>

          <div className='mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between'>
            <div className='relative w-full sm:max-w-xs'>
              <Search
                size={15}
                className='absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400'
                aria-hidden
              />
              <input
                type='search'
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder='Search in this section'
                aria-label='Search in this section'
                className='w-full rounded-xl border border-gray-200 bg-gray-50 py-2.5 pl-10 pr-3 text-xs outline-none transition focus:border-[#1E7167]/40 focus:bg-white focus:ring-2 focus:ring-[#1E7167]/10'
              />
            </div>

            {typeOptions.length > 1 ? (
              <div
                className='flex flex-wrap gap-1.5'
                role='group'
                aria-label='Filter by resource type'
              >
                {typeOptions.map((option) => {
                  const active = typeFilter === option.slug
                  return (
                    <button
                      key={option.slug}
                      type='button'
                      onClick={() => setTypeFilter(option.slug)}
                      aria-pressed={active}
                      className={`rounded-full px-3 py-1.5 text-[11px] font-bold transition-all ${
                        active
                          ? 'bg-[#1E7167] text-white shadow-sm'
                          : 'border border-gray-200 bg-white text-gray-500 hover:border-[#1E7167]/30 hover:text-[#1E7167]'
                      }`}
                    >
                      {option.label}
                    </button>
                  )
                })}
              </div>
            ) : null}
          </div>

          <div className='space-y-6'>
            {visibleGroups.map((group) => {
              return (
                <section key={group.slug} aria-label={group.label}>
                  <h3 className='mb-2 border-b border-gray-100 pb-2 text-sm font-bold text-gray-700'>
                    {group.label}
                  </h3>
                  <div className='divide-y divide-gray-100'>
                    {group.materials.map((material) => (
                      <MaterialRow key={material.id} material={material} />
                    ))}
                  </div>
                </section>
              )
            })}
          </div>

          {!visibleGroups.length ? (
            <div className='mt-4 rounded-2xl border border-dashed border-gray-200 bg-white px-6 py-10 text-center'>
              <p className='text-sm font-bold text-gray-700'>
                {query ? `No resources match “${query}”` : 'Nothing here yet'}
              </p>
              <p className='mt-1 text-xs text-gray-400'>
                {query
                  ? 'Try a shorter keyword, or clear the search to see everything in this section.'
                  : 'Check back after the next update.'}
              </p>
              {query ? (
                <button
                  type='button'
                  onClick={() => setQuery('')}
                  className='mt-4 rounded-lg bg-[#1E7167] px-4 py-2 text-xs font-bold text-white transition-all hover:bg-[#175A52] active:scale-95'
                >
                  Clear search
                </button>
              ) : null}
            </div>
          ) : null}
        </section>
      ) : null}

      {!hasGroups && !children.length ? (
        <div className='rounded-2xl border border-dashed border-gray-200 bg-white px-6 py-16 text-center'>
          <h2 className='text-base font-bold text-gray-800'>
            No resources yet
          </h2>
          <p className='mt-2 text-xs text-gray-400'>
            Nothing has been uploaded to this section yet — check back soon.
          </p>
        </div>
      ) : null}
    </main>
  )
}
