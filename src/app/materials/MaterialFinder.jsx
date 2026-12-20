'use client'

import { useCallback, useMemo, useState } from 'react'
import Link from 'next/link'
import {
  Bookmark,
  Check,
  ChevronDown,
  ChevronRight,
  Download,
  FileText,
  LibraryBig,
  RotateCcw,
  Search,
  SlidersHorizontal,
  X
} from 'lucide-react'
import { toggleMaterialHeart } from './action'
import { getMaterialFileUrl, getMaterialOpenUrl } from './materialAccess'
import { useToast } from '@/hooks/use-toast'
import { useSelector } from 'react-redux'
import {
  RESOURCE_TABS,
  normalizeResourceType,
  resourceLabel
} from '@/constants/materialTaxonomy'

// Student-first study material finder.
// All resources load at once. Level/course/term, search and the category tabs
// simply narrow that one list, so filters always show exact results.

const ALL = '__all__'

const materialMatches = (material, term) =>
  !term ||
  `${material.title || ''} ${material.description || ''} ${
    resourceLabel(material.resource_type, material) || ''
  }`
    .toLowerCase()
    .includes(term)

const fileTypeLabel = (url = '') => {
  if (/\.pdf($|\?)/i.test(url)) return 'PDF'
  if (/\.(docx?|rtf|odt)($|\?)/i.test(url)) return 'DOC'
  if (/\.(pptx?)($|\?)/i.test(url)) return 'SLIDES'
  if (/\.(xlsx?|csv)($|\?)/i.test(url)) return 'SHEET'
  if (/\.(png|jpe?g|webp|gif)($|\?)/i.test(url)) return 'IMAGE'
  return 'FILE'
}

function StepHeader({ number, title, subtitle, active, complete }) {
  return (
    <div
      className={`flex items-start gap-3 ${active ? '' : 'opacity-90'}`}
      aria-current={active ? 'step' : undefined}
    >
      <span
        className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold transition-colors ${
          complete
            ? 'bg-brand text-white'
            : active
              ? 'bg-brand text-white ring-4 ring-brand/15'
              : 'bg-gray-100 text-gray-400'
        }`}
      >
        {complete ? <Check size={15} /> : number}
      </span>
      <div className='min-w-0 flex-1'>
        <h2 className='text-sm font-bold text-gray-900'>{title}</h2>
        <p className='mt-0.5 text-[11px] text-gray-500'>{subtitle}</p>
      </div>
    </div>
  )
}

function FilterSelect({ label, value, onChange, options, placeholder }) {
  return (
    <label className='block'>
      <span className='mb-2 block text-[11px] font-bold uppercase tracking-wide text-gray-500'>
        {label}
      </span>
      <div className='relative'>
        <select
          value={value}
          onChange={(event) => onChange(event.target.value)}
          aria-label={label}
          className='h-12 w-full appearance-none rounded-xl border border-gray-200 bg-white px-4 pr-10 text-sm font-semibold text-gray-800 outline-none transition focus:border-brand focus:ring-4 focus:ring-brand/10'
        >
          <option value=''>{placeholder}</option>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown
          size={15}
          className='pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-400'
          aria-hidden
        />
      </div>
    </label>
  )
}

function ResourceCard({ material, onOpen, onHeart, hearted, hearts }) {
  const fileUrl = getMaterialFileUrl(material)
  const openUrl = getMaterialOpenUrl(material)
  const type = fileTypeLabel(fileUrl)
  const category = resourceLabel(material.resource_type, material)

  const handleCardClick = (event) => {
    if (event.target.closest('button,a')) return
    onOpen(material)
  }

  return (
    <article
      onClick={handleCardClick}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          onOpen(material)
        }
      }}
      role='button'
      tabIndex={0}
      className={`group flex flex-col gap-4 rounded-2xl border border-gray-100 bg-white p-4 shadow-[0_1px_2px_rgba(12,38,44,0.03)] transition-all sm:flex-row sm:items-center sm:justify-between ${
        openUrl
          ? 'cursor-pointer hover:-translate-y-0.5 hover:border-brand/25 hover:shadow-[0_14px_34px_-24px_rgba(12,38,44,0.35)]'
          : 'opacity-90'
      }`}
    >
      <div className='flex min-w-0 gap-3.5'>
        <div className='flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand'>
          <FileText size={19} aria-hidden />
        </div>
        <div className='min-w-0'>
          <div className='flex flex-wrap items-center gap-2'>
            <h3
              className='text-sm font-bold text-gray-900'
              title={material.title}
            >
              {material.title}
            </h3>
            <span className='rounded-md bg-gray-100 px-1.5 py-0.5 text-[9px] font-bold tracking-wide text-gray-500'>
              {type}
            </span>
            <span className='rounded-md bg-ochre/10 px-1.5 py-0.5 text-[9px] font-bold tracking-wide text-ochre'>
              {category}
            </span>
          </div>
          {material.description ? (
            <p className='mt-1 line-clamp-2 text-xs text-gray-500'>
              {material.description}
            </p>
          ) : null}
          <p className='mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] text-gray-400'>
            {material.contextLabel ? (
              <span className='font-semibold text-gray-500'>
                {material.contextLabel}
              </span>
            ) : null}
            {material.createdAt ? (
              <span>
                Added {new Date(material.createdAt).toLocaleDateString()}
              </span>
            ) : null}
          </p>
        </div>
      </div>

      <div className='flex shrink-0 items-center gap-2 self-end sm:self-center'>
        <button
          type='button'
          onClick={(event) => {
            event.stopPropagation()
            onHeart(material)
          }}
          aria-pressed={hearted}
          aria-label={hearted ? 'Remove bookmark' : 'Bookmark resource'}
          className={`flex items-center gap-1 rounded-lg border px-2.5 py-2 text-[11px] font-bold transition ${
            hearted
              ? 'border-rose-200 bg-rose-50 text-rose-500'
              : 'border-gray-200 text-gray-500 hover:border-rose-200 hover:text-rose-500'
          }`}
        >
          <Bookmark size={14} fill={hearted ? 'currentColor' : 'none'} />
          {hearts}
        </button>
        <button
          type='button'
          onClick={(event) => {
            event.stopPropagation()
            onOpen(material)
          }}
          className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-[11px] font-bold text-white transition ${
            openUrl
              ? 'bg-brand hover:bg-brand-dark'
              : 'cursor-not-allowed bg-gray-200 text-gray-500'
          }`}
        >
          {openUrl ? (
            <>
              <Download size={13} /> Open
            </>
          ) : (
            'Coming soon'
          )}
        </button>
      </div>
    </article>
  )
}

export default function MaterialFinder({ tree = [] }) {
  const { toast } = useToast()
  const user = useSelector((state) => state.user?.data)

  const [levelSlug, setLevelSlug] = useState('')
  const [courseSlug, setCourseSlug] = useState('')
  const [termSlug, setTermSlug] = useState('')
  const [activeTab, setActiveTab] = useState(ALL)
  const [query, setQuery] = useState('')
  const [heartOverrides, setHeartOverrides] = useState({})

  // Flatten the browse tree once. Each resource keeps its exact level, course,
  // semester/year and normalized category so every filter matches precisely.
  const allResources = useMemo(() => {
    const items = []
    const walk = (node, ancestors = {}) => {
      const path = { ...ancestors }
      if (node.type === 'level') path.level = node
      else if (node.type === 'course') path.course = node
      else if (node.type === 'period') path.period = node
      ;(node.groups || []).forEach((group) => {
        ;(group.materials || []).forEach((material) => {
          const context = [
            path.level?.title,
            path.course?.title,
            path.period?.title
          ]
            .filter(Boolean)
            .join(' · ')
          items.push({
            ...material,
            levelSlug: path.level?.slug || '',
            courseSlug: path.course?.slug || '',
            termSlug: path.period?.slug || material.period_slug || '',
            contextLabel: context || material.period || '',
            resourceKey: normalizeResourceType(material.resource_type, material)
          })
        })
      })
      ;(node.children || []).forEach((child) => walk(child, path))
    }
    tree.forEach((node) => walk(node))
    return items
  }, [tree])

  // Options come from every resource so each filter works on its own.
  const levels = useMemo(() => {
    const byValue = new Map()
    tree.forEach((node) => byValue.set(node.slug, node.title))
    return [...byValue.entries()].map(([value, label]) => ({ value, label }))
  }, [tree])

  const courses = useMemo(() => {
    const byValue = new Map()
    tree.forEach((level) => {
      ;(level.children || []).forEach((course) => {
        if (course.type !== 'course') return
        if (levelSlug && level.slug !== levelSlug) return
        byValue.set(course.slug, course.title)
      })
    })
    return [...byValue.entries()].map(([value, label]) => ({ value, label }))
  }, [tree, levelSlug])

  const terms = useMemo(() => {
    const byValue = new Map()
    allResources.forEach((item) => {
      if (courseSlug && item.courseSlug !== courseSlug) return
      if (item.termSlug && item.period) {
        byValue.set(item.termSlug, item.period)
      }
    })
    return [...byValue.entries()]
      .map(([value, label]) => ({ value, label }))
      .sort((a, b) => a.label.localeCompare(b.label))
  }, [allResources, courseSlug])

  // Level, course, term and search narrow the pool. Tabs then pick the exact
  // category from that pool — never the default "all" list.
  const baseResources = useMemo(() => {
    const term = query.trim().toLowerCase()
    return allResources.filter((item) => {
      if (levelSlug && item.levelSlug !== levelSlug) return false
      if (courseSlug && item.courseSlug !== courseSlug) return false
      if (
        termSlug &&
        item.termSlug !== termSlug &&
        item.period_slug !== termSlug
      )
        return false
      return materialMatches(item, term)
    })
  }, [allResources, levelSlug, courseSlug, termSlug, query])

  const tabCounts = useMemo(() => {
    const counts = {}
    RESOURCE_TABS.forEach((tab) => {
      counts[tab.value] = baseResources.filter(
        (item) => item.resourceKey === tab.value
      ).length
    })
    return counts
  }, [baseResources])

  const visibleMaterials = useMemo(
    () =>
      activeTab === ALL
        ? baseResources
        : baseResources.filter((item) => item.resourceKey === activeTab),
    [activeTab, baseResources]
  )

  const activeTabLabel = RESOURCE_TABS.find(
    (tab) => tab.value === activeTab
  )?.label

  const activeFilters = useMemo(() => {
    const chips = []
    if (levelSlug)
      chips.push({
        key: 'level',
        label:
          levels.find((item) => item.value === levelSlug)?.label || 'Level',
        clear: () => {
          setLevelSlug('')
          setCourseSlug('')
          setTermSlug('')
        }
      })
    if (courseSlug)
      chips.push({
        key: 'course',
        label:
          courses.find((item) => item.value === courseSlug)?.label || 'Course',
        clear: () => {
          setCourseSlug('')
          setTermSlug('')
        }
      })
    if (termSlug)
      chips.push({
        key: 'term',
        label: terms.find((item) => item.value === termSlug)?.label || 'Term',
        clear: () => setTermSlug('')
      })
    if (query.trim())
      chips.push({
        key: 'query',
        label: `“${query.trim()}”`,
        clear: () => setQuery('')
      })
    return chips
  }, [levelSlug, courseSlug, termSlug, query, levels, courses, terms])

  const hasFilters = Boolean(activeFilters.length || activeTab !== ALL)

  const reset = useCallback(() => {
    setLevelSlug('')
    setCourseSlug('')
    setTermSlug('')
    setActiveTab(ALL)
    setQuery('')
  }, [])

  const openMaterial = (material) => {
    const url = getMaterialOpenUrl(material)
    if (!url) {
      toast({
        title: 'File not ready yet',
        description:
          'This resource has not been uploaded yet. Please check back soon.'
      })
      return
    }
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  const toggleHeart = async (material) => {
    if (!user) {
      toast({
        title: 'Login required',
        description: 'Please log in to bookmark resources.'
      })
      return
    }
    const role = user.role || user.roles
    let isStudent = false
    try {
      const parsed = typeof role === 'string' ? JSON.parse(role) : role
      isStudent = Boolean(parsed?.student)
    } catch {
      isStudent = false
    }
    if (!isStudent) {
      toast({
        title: 'Students only',
        description: 'Bookmarks are available for student accounts.'
      })
      return
    }

    const previous = heartOverrides[material.id]
    const wasHearted = previous?.is_hearted ?? Boolean(material.is_hearted)
    const count = material.hearts_count || 0
    setHeartOverrides((current) => ({
      ...current,
      [material.id]: {
        is_hearted: !wasHearted,
        hearts_count: Math.max(0, count + (wasHearted ? -1 : 1))
      }
    }))

    try {
      const result = await toggleMaterialHeart(material.id)
      if (result?.success === false) throw new Error(result.message)
      if (result?.data) {
        setHeartOverrides((current) => ({
          ...current,
          [material.id]: result.data
        }))
      }
    } catch (error) {
      setHeartOverrides((current) => ({ ...current, [material.id]: previous }))
      toast({
        variant: 'destructive',
        title: 'Could not save bookmark',
        description: error.message || 'Please try again.'
      })
    }
  }

  const heading = activeTabLabel
    ? `${activeTabLabel} materials`
    : hasFilters
      ? 'Filtered study materials'
      : 'All study materials'

  const countLabel = `${visibleMaterials.length} resource${
    visibleMaterials.length === 1 ? '' : 's'
  }${
    hasFilters
      ? activeTabLabel
        ? ` in ${activeTabLabel} matching your filters`
        : ' matching all filters'
      : ' available'
  }`

  return (
    <main className='min-h-[70vh] bg-[#F7FAF9] pb-20 pt-8'>
      <div className='mx-auto max-w-6xl px-4 sm:px-6'>
        <header className='mb-5'>
          <h1 className='text-2xl font-extrabold tracking-tight text-gray-900'>
            Study materials
          </h1>
          <p className='mt-1.5 text-sm text-gray-500'>
            Filter to your class below, or open a class to browse it section by
            section. Every file opens instantly — nothing is locked.
          </p>
        </header>

        {/* Quick entry: clicking a class opens its own browsable section page */}
        {levels.length ? (
          <section aria-label='Browse by class' className='mb-6'>
            <div className='mb-3 flex flex-wrap items-baseline justify-between gap-2'>
              <h2 className='text-sm font-bold text-gray-900'>
                Browse by class / level
              </h2>
              <span className='text-[11px] font-semibold text-gray-400'>
                {levels.length} {levels.length === 1 ? 'level' : 'levels'} ·
                opens notes, syllabus and question papers
              </span>
            </div>
            <div className='flex flex-wrap gap-2'>
              {levels.map(({ value, label }) => (
                <Link
                  key={value}
                  href={`/materials/${encodeURIComponent(value)}`}
                  className='group inline-flex items-center gap-1.5 rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-xs font-bold text-gray-700 shadow-sm transition hover:-translate-y-0.5 hover:border-brand/40 hover:text-brand hover:shadow-card'
                >
                  {label}
                  <ChevronRight
                    size={14}
                    className='text-gray-400 transition group-hover:translate-x-0.5 group-hover:text-brand'
                    aria-hidden
                  />
                </Link>
              ))}
            </div>
          </section>
        ) : null}

        <div className='grid items-start gap-6 lg:grid-cols-[260px_minmax(0,1fr)]'>
          {/* Left sidebar: every filter stays together */}
          <aside data-reveal='left' className='lg:sticky lg:top-6'>
            <section
              aria-label='Find study materials'
              className='rounded-2xl border border-gray-100 bg-white p-5 shadow-card'
            >
              <div className='mb-5 flex flex-wrap items-center justify-between gap-3'>
                <div className='flex items-center gap-2.5'>
                  <span className='flex h-9 w-9 items-center justify-center rounded-xl bg-brand-soft text-brand'>
                    <SlidersHorizontal size={17} />
                  </span>
                  <h2 className='text-sm font-bold text-gray-900'>
                    Find your materials
                  </h2>
                </div>
                {hasFilters ? (
                  <button
                    type='button'
                    onClick={reset}
                    className='inline-flex items-center gap-1.5 rounded-lg border border-gray-200 px-3 py-2 text-[11px] font-bold text-gray-500 transition hover:border-brand/40 hover:text-brand'
                  >
                    <RotateCcw size={13} /> Reset all
                  </button>
                ) : null}
              </div>

              <div className='mt-5 space-y-5'>
                <div className='space-y-3'>
                  <StepHeader
                    number='1'
                    title='Level'
                    subtitle='Your program or class'
                    active={!levelSlug}
                    complete={Boolean(levelSlug)}
                  />
                  <FilterSelect
                    label='Select level'
                    value={levelSlug}
                    onChange={(value) => {
                      setLevelSlug(value)
                      setCourseSlug('')
                      setTermSlug('')
                    }}
                    options={levels}
                    placeholder='All levels'
                  />
                </div>

                <div className='space-y-3'>
                  <StepHeader
                    number='2'
                    title='Course'
                    subtitle='Subject you are studying'
                    active={!courseSlug}
                    complete={Boolean(courseSlug)}
                  />
                  <FilterSelect
                    label='Select course'
                    value={courseSlug}
                    onChange={(value) => {
                      setCourseSlug(value)
                      setTermSlug('')
                    }}
                    options={courses}
                    placeholder='All courses'
                  />
                </div>

                <div className='space-y-3'>
                  <StepHeader
                    number='3'
                    title='Semester / Year'
                    subtitle='Filter to your current term'
                    active={!termSlug}
                    complete={Boolean(termSlug)}
                  />
                  <FilterSelect
                    label='Select semester or year'
                    value={termSlug}
                    onChange={setTermSlug}
                    options={terms}
                    placeholder='All terms'
                  />
                </div>
              </div>

              <div className='mt-5'>
                <label
                  htmlFor='material-search'
                  className='mb-2 block text-[11px] font-bold uppercase tracking-wide text-gray-500'
                >
                  Search resources
                </label>
                <div className='relative'>
                  <Search
                    size={14}
                    className='absolute left-3 top-1/2 -translate-y-1/2 text-gray-400'
                    aria-hidden
                  />
                  <input
                    id='material-search'
                    type='search'
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder='Search resources…'
                    className='h-11 w-full rounded-xl border border-gray-200 bg-white pl-9 pr-3 text-xs outline-none transition focus:border-brand focus:ring-4 focus:ring-brand/10'
                  />
                </div>
              </div>

              {activeFilters.length ? (
                <div className='mt-5 flex flex-wrap items-center gap-2 border-t border-gray-100 pt-4'>
                  <span className='text-[11px] font-bold text-gray-400'>
                    Active filters:
                  </span>
                  {activeFilters.map((chip) => (
                    <button
                      key={chip.key}
                      type='button'
                      onClick={chip.clear}
                      className='inline-flex items-center gap-1.5 rounded-full bg-brand-soft px-3 py-1.5 text-[11px] font-bold text-brand transition hover:bg-brand hover:text-white'
                    >
                      {chip.label}
                      <X size={12} aria-hidden />
                    </button>
                  ))}
                </div>
              ) : null}
            </section>
          </aside>

          {/* Right side: category tabs and matching resources */}
          <section className='min-w-0' aria-label='Study materials'>
            {/* Category tabs — each tab shows only its own materials */}
            <div
              role='tablist'
              aria-label='Material categories'
              className='no-scrollbar -mx-1 mb-5 flex gap-2 overflow-x-auto px-1 pb-1'
            >
              {[{ value: ALL, label: 'All resources' }, ...RESOURCE_TABS].map(
                (tab) => {
                  const active = activeTab === tab.value
                  const count =
                    tab.value === ALL
                      ? baseResources.length
                      : tabCounts[tab.value] || 0
                  return (
                    <button
                      key={tab.value}
                      type='button'
                      role='tab'
                      aria-selected={active}
                      onClick={() => setActiveTab(tab.value)}
                      className={`inline-flex shrink-0 items-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-bold transition ${
                        active
                          ? 'border-brand bg-brand text-white shadow-card'
                          : 'border-gray-200 bg-white text-gray-600 hover:border-brand/40 hover:text-brand'
                      }`}
                    >
                      {tab.label}
                      <span
                        className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                          active
                            ? 'bg-white/20 text-white'
                            : 'bg-gray-100 text-gray-500'
                        }`}
                      >
                        {count}
                      </span>
                    </button>
                  )
                }
              )}
            </div>

            <div className='mb-4'>
              <h2 className='text-lg font-extrabold text-gray-900'>
                {heading}
              </h2>
              <p className='mt-1 text-xs text-gray-500' aria-live='polite'>
                {countLabel}
              </p>
            </div>

            {visibleMaterials.length ? (
              <div className='space-y-2.5'>
                {visibleMaterials.map((material) => {
                  const override = heartOverrides[material.id]
                  return (
                    <ResourceCard
                      key={material.id}
                      material={material}
                      onOpen={openMaterial}
                      onHeart={toggleHeart}
                      hearted={
                        override?.is_hearted ?? Boolean(material.is_hearted)
                      }
                      hearts={
                        override?.hearts_count ?? material.hearts_count ?? 0
                      }
                    />
                  )
                })}
              </div>
            ) : (
              <div className='rounded-2xl border border-dashed border-gray-200 bg-white px-6 py-14 text-center'>
                <span className='mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-soft text-brand'>
                  <LibraryBig size={24} />
                </span>
                <h3 className='text-sm font-bold text-gray-800'>
                  {allResources.length
                    ? activeTabLabel
                      ? `No ${activeTabLabel.toLowerCase()} resources found`
                      : 'No resources match these filters'
                    : 'No study materials yet'}
                </h3>
                <p className='mx-auto mt-1 max-w-sm text-xs text-gray-500'>
                  {allResources.length
                    ? 'Try another category or change the level, course, term or keyword.'
                    : 'Resources will appear here once they are uploaded.'}
                </p>
                {hasFilters ? (
                  <button
                    type='button'
                    onClick={reset}
                    className='mt-5 inline-flex items-center gap-1.5 rounded-xl bg-brand px-4 py-2.5 text-xs font-bold text-white transition hover:bg-brand-dark'
                  >
                    <X size={13} /> Clear filters
                  </button>
                ) : null}
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  )
}
