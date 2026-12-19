'use client'

import { useCallback, useMemo, useState } from 'react'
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

// Student-first study material finder.
// Every resource is visible by default; the filters simply narrow that list.

const ALL = '__all__'

const materialMatches = (material, term) =>
  !term ||
  `${material.title || ''} ${material.description || ''} ${
    material.resource_label || ''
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

function FilterSelect({
  label,
  value,
  onChange,
  options,
  placeholder,
  disabled
}) {
  return (
    <label className='block'>
      <span className='mb-2 block text-[11px] font-bold uppercase tracking-wide text-gray-500'>
        {label}
      </span>
      <div className='relative'>
        <select
          value={value}
          onChange={(event) => onChange(event.target.value)}
          disabled={disabled}
          aria-label={label}
          className='h-12 w-full appearance-none rounded-xl border border-gray-200 bg-white px-4 pr-10 text-sm font-semibold text-gray-800 outline-none transition focus:border-brand focus:ring-4 focus:ring-brand/10 disabled:cursor-not-allowed disabled:bg-gray-50 disabled:text-gray-400'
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
  const url = getMaterialFileUrl(material)
  const type = fileTypeLabel(url)

  return (
    <article className='group flex flex-col gap-4 rounded-2xl border border-gray-100 bg-white p-4 shadow-[0_1px_2px_rgba(12,38,44,0.03)] transition-all hover:-translate-y-0.5 hover:border-brand/25 hover:shadow-[0_14px_34px_-24px_rgba(12,38,44,0.35)] sm:flex-row sm:items-center sm:justify-between'>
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
            {material.resource_label ? (
              <span className='rounded-md bg-ochre/10 px-1.5 py-0.5 text-[9px] font-bold tracking-wide text-ochre'>
                {material.resource_label}
              </span>
            ) : null}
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
          onClick={() => onHeart(material)}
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
          onClick={() => onOpen(material)}
          disabled={!url}
          className='inline-flex items-center gap-1.5 rounded-lg bg-brand px-3.5 py-2 text-[11px] font-bold text-white transition hover:bg-brand-dark disabled:cursor-not-allowed disabled:bg-gray-200 disabled:text-gray-500'
        >
          {url ? (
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
  const [typeFilter, setTypeFilter] = useState(ALL)
  const [query, setQuery] = useState('')
  const [heartOverrides, setHeartOverrides] = useState({})

  // The browse tree already contains every material, grouped under its level →
  // course → semester/year. Flatten it once so the page has content on load.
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
            contextLabel: context || material.period || ''
          })
        })
      })
      ;(node.children || []).forEach((child) => walk(child, path))
    }
    tree.forEach((node) => walk(node))
    return items
  }, [tree])

  const levels = useMemo(
    () =>
      tree.map((node) => ({
        value: node.slug,
        label: node.title,
        node
      })),
    [tree]
  )

  const selectedLevel = useMemo(
    () => levels.find((item) => item.value === levelSlug)?.node || null,
    [levels, levelSlug]
  )

  const courses = useMemo(
    () =>
      (selectedLevel?.children || [])
        .filter((child) => child.type === 'course')
        .map((node) => ({ value: node.slug, label: node.title, node })),
    [selectedLevel]
  )

  const selectedCourse = useMemo(
    () => courses.find((item) => item.value === courseSlug)?.node || null,
    [courses, courseSlug]
  )

  // Resources narrowed by the chosen level and course. Period and type options
  // are derived from this set so they never offer empty filters.
  const scopedResources = useMemo(
    () =>
      allResources.filter(
        (item) =>
          (!levelSlug || item.levelSlug === levelSlug) &&
          (!courseSlug || item.courseSlug === courseSlug)
      ),
    [allResources, levelSlug, courseSlug]
  )

  const terms = useMemo(() => {
    const byValue = new Map()
    const walk = (node) => {
      if (node.type === 'period') {
        byValue.set(node.slug, { value: node.slug, label: node.title })
      }
      ;(node.children || []).forEach(walk)
    }
    ;(selectedCourse?.children || []).forEach(walk)
    scopedResources.forEach((item) => {
      if (item.termSlug && item.period) {
        byValue.set(item.termSlug, {
          value: item.termSlug,
          label: item.period
        })
      }
    })
    return [...byValue.values()].sort((a, b) => a.label.localeCompare(b.label))
  }, [selectedCourse, scopedResources])

  const selectedTerm = useMemo(
    () => terms.find((item) => item.value === termSlug)?.label || '',
    [terms, termSlug]
  )

  const resourceOptions = useMemo(() => {
    const byValue = new Map()
    scopedResources.forEach((item) => {
      const value = item.resource_slug || 'other'
      byValue.set(value, { value, label: item.resource_label || 'Other' })
    })
    return [...byValue.values()].sort((a, b) => a.label.localeCompare(b.label))
  }, [scopedResources])

  const visibleMaterials = useMemo(() => {
    const term = query.trim().toLowerCase()
    return scopedResources.filter((item) => {
      const matchesTerm =
        !termSlug || item.termSlug === termSlug || item.period === selectedTerm
      const matchesType =
        typeFilter === ALL || (item.resource_slug || 'other') === typeFilter
      return matchesTerm && matchesType && materialMatches(item, term)
    })
  }, [scopedResources, termSlug, selectedTerm, typeFilter, query])

  const groupedMaterials = useMemo(() => {
    const groups = new Map()
    visibleMaterials.forEach((material) => {
      const key = material.resource_label || 'Other resources'
      if (!groups.has(key)) groups.set(key, [])
      groups.get(key).push(material)
    })
    return [...groups.entries()].map(([label, items]) => ({ label, items }))
  }, [visibleMaterials])

  const hasFilters = Boolean(
    levelSlug || courseSlug || termSlug || typeFilter !== ALL || query
  )

  const reset = useCallback(() => {
    setLevelSlug('')
    setCourseSlug('')
    setTermSlug('')
    setTypeFilter(ALL)
    setQuery('')
  }, [])

  const selectLevel = (value) => {
    setLevelSlug(value)
    setCourseSlug('')
    setTermSlug('')
    setTypeFilter(ALL)
    setQuery('')
  }

  const selectCourse = (value) => {
    setCourseSlug(value)
    setTermSlug('')
    setTypeFilter(ALL)
    setQuery('')
  }

  const openMaterial = (material) => {
    const url = getMaterialOpenUrl(material)
    if (!url) {
      toast({
        title: 'File not ready',
        description: 'This resource has not been uploaded yet.'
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

  const heading = selectedCourse
    ? `${selectedCourse.title} materials`
    : selectedLevel
      ? `${selectedLevel.title} materials`
      : 'All study materials'

  const countLabel = `${visibleMaterials.length} resource${
    visibleMaterials.length === 1 ? '' : 's'
  }${hasFilters ? ' matching your filters' : ' available'}`

  return (
    <main className='min-h-[70vh] bg-[#F7FAF9] pb-20 pt-8'>
      <div className='mx-auto max-w-6xl px-4 sm:px-6'>
        <header className='mb-5'>
          <h1 className='text-2xl font-extrabold tracking-tight text-gray-900'>
            Study materials
          </h1>
        </header>

        {/* Filter panel — all three filters live on this single page */}
        <section
          aria-label='Find study materials'
          className='rounded-2xl border border-gray-100 bg-white p-5 shadow-card sm:p-6'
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

          <div className='grid gap-5 lg:grid-cols-3'>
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
                onChange={selectLevel}
                options={levels}
                placeholder='All levels'
              />
            </div>

            <div className='space-y-3'>
              <StepHeader
                number='2'
                title='Course'
                subtitle='Subject you are studying'
                active={Boolean(levelSlug) && !courseSlug}
                complete={Boolean(courseSlug)}
              />
              <FilterSelect
                label='Select course'
                value={courseSlug}
                onChange={selectCourse}
                options={courses}
                placeholder={levelSlug ? 'All courses' : 'Choose a level first'}
                disabled={!levelSlug}
              />
            </div>

            <div className='space-y-3'>
              <StepHeader
                number='3'
                title='Semester / Year'
                subtitle='Filter to your current term'
                active={Boolean(courseSlug) && !termSlug}
                complete={Boolean(termSlug)}
              />
              <FilterSelect
                label='Select semester or year'
                value={termSlug}
                onChange={(value) => {
                  setTermSlug(value)
                  setQuery('')
                }}
                options={terms}
                placeholder={courseSlug ? 'All terms' : 'Choose a course first'}
                disabled={!courseSlug}
              />
            </div>
          </div>

          {/* Breadcrumb of the current selection */}
          {hasFilters ? (
            <div className='mt-5 flex flex-wrap items-center gap-2 border-t border-gray-100 pt-4 text-[11px] font-semibold text-gray-500'>
              <LibraryBig size={13} className='text-brand' />
              <button
                type='button'
                onClick={() => {
                  setLevelSlug('')
                  setCourseSlug('')
                  setTermSlug('')
                }}
                className='hover:text-brand'
              >
                {selectedLevel?.title || 'All levels'}
              </button>
              {selectedCourse ? (
                <>
                  <ChevronRight size={12} />
                  <button
                    type='button'
                    onClick={() => {
                      setCourseSlug('')
                      setTermSlug('')
                    }}
                    className='hover:text-brand'
                  >
                    {selectedCourse.title}
                  </button>
                </>
              ) : null}
              {selectedTerm ? (
                <>
                  <ChevronRight size={12} />
                  <span className='text-brand'>{selectedTerm}</span>
                </>
              ) : null}
            </div>
          ) : null}
        </section>

        {/* Results */}
        <section className='mt-6' aria-label='Study materials'>
          <div className='mb-4 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between'>
            <div>
              <h2 className='text-lg font-extrabold text-gray-900'>
                {heading}
              </h2>
              <p className='mt-1 text-xs text-gray-500' aria-live='polite'>
                {countLabel}
              </p>
            </div>

            <div className='flex flex-col gap-2 sm:flex-row sm:items-center'>
              <div className='relative w-full sm:w-56'>
                <Search
                  size={14}
                  className='absolute left-3 top-1/2 -translate-y-1/2 text-gray-400'
                  aria-hidden
                />
                <input
                  type='search'
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder='Search resources…'
                  aria-label='Search resources'
                  className='h-10 w-full rounded-xl border border-gray-200 bg-white pl-9 pr-3 text-xs outline-none transition focus:border-brand focus:ring-4 focus:ring-brand/10'
                />
              </div>
              {resourceOptions.length > 1 ? (
                <div className='relative w-full sm:w-44'>
                  <select
                    value={typeFilter}
                    onChange={(event) => setTypeFilter(event.target.value)}
                    aria-label='Filter by resource type'
                    className='h-10 w-full appearance-none rounded-xl border border-gray-200 bg-white px-3 pr-8 text-xs font-semibold text-gray-700 outline-none transition focus:border-brand focus:ring-4 focus:ring-brand/10'
                  >
                    <option value={ALL}>All types</option>
                    {resourceOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    size={14}
                    className='pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400'
                    aria-hidden
                  />
                </div>
              ) : null}
            </div>
          </div>

          {visibleMaterials.length ? (
            <div className='space-y-6'>
              {groupedMaterials.map((group) => (
                <div key={group.label}>
                  <div className='mb-2 flex items-center gap-2'>
                    <h3 className='text-xs font-bold uppercase tracking-wide text-gray-500'>
                      {group.label}
                    </h3>
                    <span className='rounded-full bg-gray-100 px-2 py-0.5 text-[10px] font-bold text-gray-500'>
                      {group.items.length}
                    </span>
                    <div className='h-px flex-1 bg-gray-100' />
                  </div>
                  <div className='space-y-2.5'>
                    {group.items.map((material) => {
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
                </div>
              ))}
            </div>
          ) : (
            <div className='rounded-2xl border border-dashed border-gray-200 bg-white px-6 py-14 text-center'>
              <span className='mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-soft text-brand'>
                <LibraryBig size={24} />
              </span>
              <h3 className='text-sm font-bold text-gray-800'>
                {allResources.length
                  ? 'No resources match these filters'
                  : 'No study materials yet'}
              </h3>
              <p className='mx-auto mt-1 max-w-sm text-xs text-gray-500'>
                {allResources.length
                  ? 'Try a different level, course, term or keyword.'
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
    </main>
  )
}
