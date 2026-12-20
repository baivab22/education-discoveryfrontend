'use client'

import { useMemo, useState } from 'react'
import { BookOpen, ChevronDown, FileText, Search, X } from 'lucide-react'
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

const matches = (material, term) => {
  if (!term) return true
  const haystack = `${material.title || ''} ${material.description || ''} ${
    material.resource_label || ''
  }`.toLowerCase()
  return haystack.includes(term)
}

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
    () => groups.flatMap((group) => group.materials || []),
    [groups]
  )

  const typeOptions = useMemo(() => {
    const options = [{ slug: 'all', label: 'All', count: allMaterials.length }]
    for (const group of groups) {
      options.push({
        slug: group.slug,
        label: group.label || 'Other',
        count: (group.materials || []).length
      })
    }
    return options
  }, [groups, allMaterials])

  const visibleGroups = useMemo(() => {
    const term = query.trim().toLowerCase()
    return groups
      .filter((group) => typeFilter === 'all' || group.slug === typeFilter)
      .map((group) => ({
        ...group,
        materials: (group.materials || []).filter((material) =>
          matches(material, term)
        )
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
  const showResources = hasOwnGroups

  return (
    <main className='mx-auto max-w-5xl px-5 pb-24 pt-8 sm:px-8'>
      <Breadcrumbs breadcrumb={breadcrumb} />

      <ol
        className='mb-8 flex flex-wrap items-center gap-2'
        aria-label='Browse progress'
      >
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

      <header className='mb-8 rounded-2xl border border-[#1E7167]/10 bg-gradient-to-br from-[#1E7167]/[0.06] via-white to-white p-6 sm:p-7'>
        <p className='mb-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#1E7167]'>
          Study materials
        </p>
        <h1 className='text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl'>
          {title}
        </h1>
        <p className='mt-3 max-w-2xl text-sm leading-relaxed text-gray-600'>
          {description ||
            'Choose your section, then open the note, syllabus, or question paper you need. Everything opens right here.'}
        </p>

        <div className='mt-5 flex flex-wrap gap-2'>
          {children.length > 0 ? (
            <span className='inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[11px] font-bold text-gray-700 shadow-sm ring-1 ring-gray-100'>
              <BookOpen size={13} className='text-[#1E7167]' aria-hidden />
              {children.length} {children.length === 1 ? 'section' : 'sections'}
            </span>
          ) : null}
          {allMaterials.length > 0 ? (
            <span className='inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[11px] font-bold text-gray-700 shadow-sm ring-1 ring-gray-100'>
              <FileText size={13} className='text-[#1E7167]' aria-hidden />
              {allMaterials.length}{' '}
              {allMaterials.length === 1 ? 'resource' : 'resources'}
            </span>
          ) : null}
          <span className='inline-flex items-center rounded-full bg-emerald-50 px-3 py-1.5 text-[11px] font-bold text-emerald-700 ring-1 ring-emerald-100'>
            Free to open
          </span>
        </div>
      </header>

      {children.length > 0 ? (
        <section aria-labelledby='browse-children' className='mb-10'>
          <div className='mb-4 flex items-end justify-between gap-3'>
            <div>
              <h2
                id='browse-children'
                className='text-lg font-bold text-gray-900'
              >
                {kind === 'level'
                  ? 'Choose a course'
                  : kind === 'course'
                    ? 'Choose a semester or year'
                    : 'Browse sections'}
              </h2>
              <p className='mt-1 text-xs text-gray-500'>
                Pick one to continue.
              </p>
            </div>
          </div>
          <BrowseGrid
            items={children}
            type={CHILD_TYPES[node?.type] || 'level'}
            basePath={basePath}
            emptyMessage='No sections have been added here yet.'
          />
        </section>
      ) : null}

      {showResources ? (
        <section aria-labelledby='browse-resources'>
          <div className='mb-4 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between'>
            <div>
              <h2
                id='browse-resources'
                className='text-lg font-bold text-gray-900'
              >
                Study resources
              </h2>
              <p className='mt-1 text-xs text-gray-500'>
                Tap <span className='font-semibold text-gray-700'>Open</span> to
                view or download the file.
              </p>
            </div>
            <p className='text-xs font-semibold text-gray-400'>
              Showing {visibleCount} of {allMaterials.length}
            </p>
          </div>

          <div className='mb-5 space-y-3 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm'>
            <div className='relative'>
              <Search
                size={16}
                className='absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400'
                aria-hidden
              />
              <input
                type='search'
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder='Search by name, e.g. syllabus, notes, question paper...'
                aria-label='Search resources'
                className='w-full rounded-xl border border-gray-200 bg-gray-50/60 py-3 pl-10 pr-10 text-sm text-gray-800 outline-none transition focus:border-[#1E7167]/40 focus:bg-white focus:ring-2 focus:ring-[#1E7167]/10'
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

            {typeOptions.length > 1 ? (
              <div className='flex flex-wrap gap-2'>
                {typeOptions.map((option) => {
                  const active = typeFilter === option.slug
                  return (
                    <button
                      key={option.slug}
                      type='button'
                      onClick={() => setTypeFilter(option.slug)}
                      aria-pressed={active}
                      className={`rounded-full px-3.5 py-2 text-[11px] font-bold transition-all ${
                        active
                          ? 'bg-[#1E7167] text-white shadow-sm'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200 hover:text-gray-800'
                      }`}
                    >
                      {option.label}
                      <span
                        className={`ml-1.5 ${
                          active ? 'text-white/80' : 'text-gray-400'
                        }`}
                      >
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
              const isCollapsed = collapsed[group.slug] === true
              return (
                <div
                  key={group.slug}
                  className='overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm'
                >
                  <button
                    type='button'
                    onClick={() => toggleGroup(group.slug)}
                    aria-expanded={!isCollapsed}
                    className='flex w-full items-center justify-between gap-3 px-5 py-4 text-left transition-colors hover:bg-gray-50/70'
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
                    <span className='rounded-full bg-[#1E7167]/5 px-2.5 py-1 text-[10px] font-bold text-[#1E7167]'>
                      {group.materials.length}{' '}
                      {group.materials.length === 1 ? 'file' : 'files'}
                    </span>
                  </button>

                  {!isCollapsed ? (
                    <div className='border-t border-gray-100 px-3 py-2 sm:px-5'>
                      {group.materials.map((material) => (
                        <MaterialRow key={material.id} material={material} />
                      ))}
                    </div>
                  ) : null}
                </div>
              )
            })}
          </div>

          {!visibleGroups.length ? (
            <div className='rounded-2xl border border-dashed border-gray-200 bg-white px-6 py-12 text-center'>
              <div className='mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-gray-50 text-gray-300'>
                <Search size={22} aria-hidden />
              </div>
              <p className='text-sm font-semibold text-gray-800'>
                No resources found
              </p>
              <p className='mx-auto mt-1 max-w-sm text-xs leading-relaxed text-gray-500'>
                {query
                  ? `Nothing matches “${query}”. Try a different name, or clear the search.`
                  : 'There are no resources in this filter yet.'}
              </p>
              {query || typeFilter !== 'all' ? (
                <button
                  type='button'
                  onClick={() => {
                    setQuery('')
                    setTypeFilter('all')
                  }}
                  className='mt-4 rounded-lg bg-[#1E7167] px-4 py-2 text-xs font-bold text-white transition-all hover:bg-[#175A52] active:scale-95'
                >
                  Clear filters
                </button>
              ) : null}
            </div>
          ) : null}
        </section>
      ) : null}

      {!children.length && !hasOwnGroups ? (
        <div className='rounded-2xl border border-dashed border-gray-200 bg-white px-6 py-16 text-center'>
          <div className='mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#1E7167]/5 text-[#1E7167]'>
            <FileText size={24} aria-hidden />
          </div>
          <h2 className='text-base font-bold text-gray-800'>
            Resources are coming soon
          </h2>
          <p className='mx-auto mt-2 max-w-sm text-sm leading-relaxed text-gray-500'>
            This section is being prepared. Check back soon for notes, syllabus,
            and question papers.
          </p>
        </div>
      ) : null}
    </main>
  )
}
