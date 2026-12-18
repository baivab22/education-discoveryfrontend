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
  const [tab, setTab] = useState('free')
  const [query, setQuery] = useState('')
  const [expandedGroup, setExpandedGroup] = useState(null)

  const kind = node?.kind || 'root'
  const currentStep = kind === 'resource' ? 'resource' : node?.type || 'level'
  const currentStepIndex = STEPS.findIndex((step) => step.key === currentStep)
  const title = breadcrumb[breadcrumb.length - 1]?.title || 'Study materials'
  const description = node?.description || ''
  const basePath = node?.path ? `/materials/${node.path}` : '/materials'

  const allMaterials = useMemo(() => node?.materials || [], [node])
  const freeCount = useMemo(
    () => allMaterials.filter((material) => !material.is_premium).length,
    [allMaterials]
  )
  const premiumCount = allMaterials.length - freeCount

  const filteredGroups = useMemo(() => {
    const term = query.trim().toLowerCase()
    return (node?.groups || [])
      .map((group) => ({
        ...group,
        materials: group.materials.filter(
          (material) =>
            (tab === 'premium' ? material.is_premium : !material.is_premium) &&
            matches(material, term)
        )
      }))
      .filter((group) => group.materials.length > 0)
  }, [node, tab, query])

  const children = node?.children || []
  const hasOwnGroups = (node?.groups || []).length > 0
  const showResources = filteredGroups.length > 0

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
        {description ? (
          <p className='mt-3 max-w-2xl text-sm leading-relaxed text-gray-500'>
            {description}
          </p>
        ) : (
          <p className='mt-3 max-w-2xl text-sm leading-relaxed text-gray-500'>
            Browse the next step below. Every resource stays in one predictable
            place: level, course, semester or year, then resource type.
          </p>
        )}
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
        <section className='mt-8' aria-labelledby='browse-resources'>
          <h2 id='browse-resources' className='mb-4 text-lg font-bold text-gray-900'>
            Resources
          </h2>

          <div className='mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between'>
            <div className='inline-flex self-start rounded-xl border border-gray-200 bg-gray-50 p-1'>
              {[
                { id: 'free', label: 'Free', count: freeCount },
                { id: 'premium', label: 'Premium', count: premiumCount }
              ].map((item) => (
                <button
                  key={item.id}
                  type='button'
                  onClick={() => {
                    setTab(item.id)
                    setExpandedGroup(null)
                  }}
                  aria-pressed={tab === item.id}
                  className={`rounded-lg px-4 py-2 text-xs font-bold transition-all ${
                    tab === item.id
                      ? 'border border-gray-200 bg-white text-[#1E7167] shadow-sm'
                      : 'border border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {item.label} ({item.count})
                </button>
              ))}
            </div>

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
                placeholder='Search these resources'
                aria-label='Search these resources'
                className='w-full rounded-xl border border-gray-200 bg-white py-2.5 pl-10 pr-3 text-xs outline-none focus:border-[#1E7167]/40 focus:ring-2 focus:ring-[#1E7167]/10'
              />
            </div>
          </div>

          <div className='space-y-3'>
            {filteredGroups.map((group) => {
              const isExpanded =
                expandedGroup === group.slug || filteredGroups.length === 1

              return (
                <div
                  key={group.slug}
                  className='overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm'
                >
                  <button
                    type='button'
                    onClick={() =>
                      setExpandedGroup(isExpanded ? null : group.slug)
                    }
                    aria-expanded={isExpanded}
                    className='flex w-full items-center justify-between gap-3 px-5 py-4 text-left transition-colors hover:bg-gray-50/60'
                  >
                    <span className='flex items-center gap-3'>
                      <ChevronDown
                        size={16}
                        className={`text-gray-400 transition-transform ${
                          isExpanded ? '' : '-rotate-90'
                        }`}
                        aria-hidden
                      />
                      <span className='text-sm font-bold text-gray-800'>
                        {group.label}
                      </span>
                    </span>
                    <span className='rounded-full bg-blue-50 px-2.5 py-1 text-[10px] font-bold text-[#1E7167]'>
                      {group.materials.length}
                    </span>
                  </button>

                  {isExpanded ? (
                    <div className='border-t border-gray-100 px-4 py-2 sm:px-6'>
                      {group.materials.map((material) => (
                        <MaterialRow key={material.id} material={material} />
                      ))}
                    </div>
                  ) : null}
                </div>
              )
            })}
          </div>

          {!showResources ? (
            <p className='mt-4 text-center text-xs font-medium text-gray-400'>
              {query
                ? `No resources match “${query}”.`
                : `No ${tab} resources are available here yet.`}
            </p>
          ) : null}
        </section>
      ) : null}

      {!children.length && !hasOwnGroups ? (
        <div className='rounded-2xl border border-dashed border-gray-200 bg-white px-6 py-16 text-center'>
          <h2 className='text-base font-bold text-gray-800'>No resources yet</h2>
          <p className='mt-2 text-xs text-gray-400'>
            Try the Free tab, or check back after the next update.
          </p>
        </div>
      ) : null}
    </main>
  )
}
