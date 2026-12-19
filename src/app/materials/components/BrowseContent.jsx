'use client'

import { useMemo, useState } from 'react'
import { ChevronDown, Search } from 'lucide-react'
import Breadcrumbs from './Breadcrumbs'
import BrowseGrid from './BrowseGrid'
import MaterialRow from './MaterialRow'

const STEPS = [
  { key: 'level', label: 'Level' },
  { key: 'course', label: 'Course' },
  { key: 'period', label: 'Semester / year' },
  { key: 'resource', label: 'Resources' }
]

const CHILD_TYPES = {
  level: 'course',
  course: 'period',
  period: 'resource'
}

const matches = (material, term) =>
  !term ||
  `${material.title} ${material.description || ''}`.toLowerCase().includes(term)

export default function BrowseContent({ node, breadcrumb = [] }) {
  const [query, setQuery] = useState('')
  const [typeFilter, setTypeFilter] = useState('all')
  const [collapsed, setCollapsed] = useState({})

  const kind = node?.kind || 'root'
  const currentStep = kind === 'resource' ? 'resource' : node?.type || 'level'
  const currentStepIndex = STEPS.findIndex((step) => step.key === currentStep)
  const title = breadcrumb[breadcrumb.length - 1]?.title || 'Study materials'
  const description = node?.description || ''
  const basePath = node?.path ? `/materials/${node.path}` : '/materials'

  const groups = useMemo(() => node?.groups || [], [node])
  const allMaterials = useMemo(
    () => groups.flatMap((group) => group.materials),
    [groups]
  )

  const typeOptions = useMemo(
    () => [
      { slug: 'all', label: 'All resources', count: allMaterials.length },
      ...groups.map((group) => ({
        slug: group.slug,
        label: group.label,
        count: group.materials.length
      }))
    ],
    [groups, allMaterials]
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

  const visibleCount = visibleGroups.reduce(
    (total, group) => total + group.materials.length,
    0
  )

  const toggleGroup = (slug) =>
    setCollapsed((previous) => ({ ...previous, [slug]: !previous[slug] }))

  const children = node?.children || []
  const hasOwnGroups = groups.length > 0

  return (
    <main className='mx-auto max-w-5xl px-5 pb-24 pt-10 sm:px-8'>
      <Breadcrumbs breadcrumb={breadcrumb} />

      <ol className='mb-8 flex flex-wrap items-center gap-2' aria-label='Browse progress'>
        {STEPS.map((step, index) => {
          const isActive = index === currentStepIndex
          const isDone = index < currentStepIndex
          return (
            <li key={step.key} className='flex items-center gap-2'>
              <span
                className={`flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-bold ${
                  isActive
                    ? 'bg-[#1E7167] text-white'
                    : isDone
                      ? 'bg-[#1E7167]/10 text-[#1E7167]'
                      : 'bg-gray-100 text-gray-400'
                }`}
                aria-current={isActive ? 'step' : undefined}
              >
                {isDone ? '✓' : index + 1}
              </span>
              <span
                className={`text-[11px] font-semibold ${
                  isActive ? 'text-[#1E7167]' : 'text-gray-400'
                }`}
              >
                {step.label}
              </span>
              {index < STEPS.length - 1 ? (
                <span className='mx-1 hidden h-px w-6 bg-gray-200 sm:block' />
              ) : null}
            </li>
          )
        })}
      </ol>

      <header className='mb-8'>
        <h1 className='text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl'>
          {title}
        </h1>
        <p className='mt-3 max-w-2xl text-sm leading-relaxed text-gray-500'>
          {description ||
            'Pick the section you need — every note, syllabus and question paper below opens straight from this page.'}
        </p>
      </header>

      {children.length > 0 ? (
        <section aria-labelledby='browse-children'>
          <h2 id='browse-children' className='mb-4 text-lg font-bold text-gray-900'>
            {kind === 'level'
              ? 'Choose a course'
              : kind === 'course'
                ? 'Choose a semester or year'
                : 'Browse resources'}
          </h2>
          <BrowseGrid
            items={children}
            type={CHILD_TYPES[node?.type] || 'level'}
            basePath={basePath}
            emptyMessage='No sections have been added here yet.'
          />
        </section>
      ) : null}

      {hasOwnGroups ? (
        <section className='mt-10' aria-labelledby='browse-resources'>
          <div className='mb-4 flex flex-wrap items-baseline justify-between gap-2'>
            <h2 id='browse-resources' className='text-lg font-bold text-gray-900'>
              Resources
            </h2>
            <span className='text-xs font-semibold text-gray-400'>
              {visibleCount} {visibleCount === 1 ? 'resource' : 'resources'} available
            </span>
          </div>

          <div className='mb-5 flex flex-col gap-3 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between'>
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
                      <span className={active ? 'ml-1 opacity-80' : 'ml-1 text-gray-400'}>
                        {option.count}
                      </span>
                    </button>
                  )
                })}
              </div>
            ) : null}
          </div>

          <div className='space-y-3'>
            {visibleGroups.map((group) => {
              const isCollapsed = Boolean(collapsed[group.slug])

              return (
                <div
                  key={group.slug}
                  className='overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm'
                >
                  <button
                    type='button'
                    onClick={() => toggleGroup(group.slug)}
                    aria-expanded={!isCollapsed}
                    className='flex w-full items-center justify-between gap-3 px-5 py-4 text-left transition-colors hover:bg-gray-50/60'
                  >
                    <span className='flex items-center gap-3'>
                      <ChevronDown
                        size={16}
                        className={`text-gray-400 transition-transform ${
                          isCollapsed ? '-rotate-90' : ''
                        }`}
                        aria-hidden
                      />
                      <span className='text-sm font-bold text-gray-800'>
                        {group.label}
                      </span>
                    </span>
                    <span className='rounded-full bg-[#1E7167]/10 px-2.5 py-1 text-[10px] font-bold text-[#1E7167]'>
                      {group.materials.length}
                    </span>
                  </button>

                  {!isCollapsed ? (
                    <div className='divide-y divide-gray-100 border-t border-gray-100 px-3 py-1 sm:px-4'>
                      {group.materials.map((material) => (
                        <MaterialRow key={material.id} material={material} />
                      ))}
                    </div>
                  ) : null}
                </div>
              )
            })}
          </div>

          {!visibleCount ? (
            <div className='mt-4 rounded-2xl border border-dashed border-gray-200 bg-white px-6 py-10 text-center'>
              <p className='text-sm font-bold text-gray-700'>
                {query ? `No resources match “${query}”` : 'Nothing here yet'}
              </p>
              <p className='mt-1 text-xs text-gray-400'>
                {query
                  ? 'Try a shorter keyword, or clear the search to see everything in this section.'
                  : 'Check back after the next update, or pick another section from the breadcrumb above.'}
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

      {!children.length && !hasOwnGroups ? (
        <div className='rounded-2xl border border-dashed border-gray-200 bg-white px-6 py-16 text-center'>
          <h2 className='text-base font-bold text-gray-800'>No resources yet</h2>
          <p className='mt-2 text-xs text-gray-400'>
            Nothing has been uploaded to this section yet — check back soon.
          </p>
        </div>
      ) : null}
    </main>
  )
}
