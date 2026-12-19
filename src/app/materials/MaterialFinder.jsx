'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  BookOpen,
  Bookmark,
  Check,
  ChevronDown,
  ChevronRight,
  Download,
  ExternalLink,
  FileText,
  GraduationCap,
  LibraryBig,
  Loader2,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Sparkles,
  X
} from 'lucide-react'
import {
  getMaterialBrowseTree,
  getMaterialsBySubject,
  toggleMaterialHeart
} from './action'
import { getMaterialFileUrl, getMaterialOpenUrl } from './materialAccess'
import { useToast } from '@/hooks/use-toast'
import { useSelector } from 'react-redux'

// Student-first study material finder.
// One screen: Level -> Course -> Semester/Year -> Resources.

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

function StepHeader({ number, title, subtitle, active, complete, children }) {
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
        {children}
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
            {material.period ? <span>{material.period}</span> : null}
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
  const [periodSlug, setPeriodSlug] = useState('')
  const [typeFilter, setTypeFilter] = useState(ALL)
  const [query, setQuery] = useState('')
  const [materials, setMaterials] = useState([])
  const [loadingMaterials, setLoadingMaterials] = useState(false)
  const [heartOverrides, setHeartOverrides] = useState({})
  const requestRef = useRef(0)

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

  // Periods come from the browse tree when available, and are supplemented by
  // the `period` field on every resource in the selected course.
  const periods = useMemo(() => {
    const byValue = new Map()
    const add = (node) => {
      if (!node) return
      byValue.set(node.slug, { value: node.slug, label: node.title })
    }
    const walk = (node) => {
      if (node.type === 'period') add(node)
      ;(node.children || []).forEach(walk)
    }
    ;(selectedCourse?.children || []).forEach(walk)
    materials.forEach((material) => {
      if (material.period_slug && material.period) {
        byValue.set(material.period_slug, {
          value: material.period_slug,
          label: material.period
        })
      }
    })
    return [...byValue.values()].sort((a, b) => a.label.localeCompare(b.label))
  }, [selectedCourse, materials])

  const selectedPeriod = useMemo(
    () => periods.find((item) => item.value === periodSlug)?.label || '',
    [periods, periodSlug]
  )

  const resourceOptions = useMemo(() => {
    const byValue = new Map()
    materials.forEach((material) => {
      const value = material.resource_slug || 'other'
      byValue.set(value, { value, label: material.resource_label || 'Other' })
    })
    return [...byValue.values()].sort((a, b) => a.label.localeCompare(b.label))
  }, [materials])

  const visibleMaterials = useMemo(() => {
    const term = query.trim().toLowerCase()
    return materials.filter((material) => {
      const matchesPeriod =
        !selectedPeriod ||
        material.period_slug === periodSlug ||
        material.period === selectedPeriod
      const matchesType =
        typeFilter === ALL || (material.resource_slug || 'other') === typeFilter
      return matchesPeriod && matchesType && materialMatches(material, term)
    })
  }, [materials, periodSlug, selectedPeriod, typeFilter, query])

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
    levelSlug || courseSlug || periodSlug || typeFilter !== ALL || query
  )

  const reset = useCallback(() => {
    setLevelSlug('')
    setCourseSlug('')
    setPeriodSlug('')
    setTypeFilter(ALL)
    setQuery('')
    setMaterials([])
  }, [])

  // Fetch every resource for the chosen course once, then filter instantly on
  // the client. Students never need to leave this page to explore a course.
  const loadCourseMaterials = useCallback(
    async (courseId) => {
      const requestId = ++requestRef.current
      setMaterials([])
      setHeartOverrides({})
      if (!courseId) {
        setLoadingMaterials(false)
        return
      }
      setLoadingMaterials(true)
      try {
        const items = await getMaterialsBySubject(courseId)
        if (requestId !== requestRef.current) return
        setMaterials(Array.isArray(items) ? items : [])
      } catch {
        if (requestId === requestRef.current) setMaterials([])
        toast({
          variant: 'destructive',
          title: 'Could not load resources',
          description: 'Please try selecting the course again.'
        })
      } finally {
        if (requestId === requestRef.current) setLoadingMaterials(false)
      }
    },
    [toast]
  )

  const selectLevel = (value) => {
    setLevelSlug(value)
    setCourseSlug('')
    setPeriodSlug('')
    setTypeFilter(ALL)
    setQuery('')
    setMaterials([])
  }

  const selectCourse = (value) => {
    setCourseSlug(value)
    setPeriodSlug('')
    setTypeFilter(ALL)
    setQuery('')
    const node = courses.find((item) => item.value === value)?.node
    loadCourseMaterials(node?.id)
  }

  const selectPeriod = (value) => {
    setPeriodSlug(value)
    setQuery('')
  }

  useEffect(() => {
    // A period chosen before resources load should still be selected once its
    // options arrive (e.g. periods with no browse-tree node).
    if (
      periodSlug &&
      periodSlug !== ALL &&
      !periods.some((p) => p.value === periodSlug)
    ) {
      setPeriodSlug('')
    }
  }, [periods, periodSlug])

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

  const statusTitle = loadingMaterials
    ? 'Loading resources…'
    : !selectedLevel
      ? 'Start by choosing your level'
      : !selectedCourse
        ? 'Now choose your course or subject'
        : !periodSlug
          ? 'Pick a semester or year'
          : visibleMaterials.length
            ? `${visibleMaterials.length} resource${
                visibleMaterials.length === 1 ? '' : 's'
              } found`
            : query || typeFilter !== ALL
              ? 'No resources match these filters'
              : 'No resources here yet'

  const statusText = !selectedLevel
    ? 'Pick the level you are studying in to see its subjects.'
    : !selectedCourse
      ? 'Subjects available for this level are listed above.'
      : !periodSlug
        ? 'All semesters and years available for this course are listed above.'
        : visibleMaterials.length
          ? 'Open a resource directly, or bookmark it for later.'
          : query || typeFilter !== ALL
            ? 'Try a different keyword or reset the filters.'
            : 'Check back soon — your teachers may still be adding files.'

  return (
    <main className='min-h-[70vh] bg-[#F7FAF9] pb-20'>
      {/* Hero */}
      <section className='relative overflow-hidden bg-brand px-5 pb-12 pt-10 text-white sm:px-8 sm:pb-14 sm:pt-14'>
        <div
          className='pointer-events-none absolute inset-0 opacity-25'
          style={{
            backgroundImage:
              'radial-gradient(circle at 12% 20%, rgba(255,255,255,0.35), transparent 38%), radial-gradient(circle at 88% 10%, rgba(255,255,255,0.2), transparent 32%)'
          }}
          aria-hidden
        />
        <div className='relative mx-auto max-w-6xl'>
          <p className='mb-3 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-white/80'>
            <Sparkles size={12} /> Your academic library
          </p>
          <h1 className='max-w-2xl text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl'>
            Find the right material, faster.
          </h1>
          <p className='mt-3 max-w-xl text-sm text-white/75'>
            Choose your level, course and semester — every note, syllabus and
            paper appears right here on one page.
          </p>

          <div className='mt-7 flex flex-wrap items-center gap-2 text-[11px] font-semibold text-white/70'>
            <span className='inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5'>
              <GraduationCap size={13} /> Level
            </span>
            <ChevronRight size={12} />
            <span className='inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5'>
              <BookOpen size={13} /> Course
            </span>
            <ChevronRight size={12} />
            <span className='inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5'>
              <LibraryBig size={13} /> Semester / Year
            </span>
            <ChevronRight size={12} />
            <span className='inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5'>
              <FileText size={13} /> Resources
            </span>
          </div>
        </div>
      </section>

      <div className='mx-auto -mt-6 max-w-6xl px-4 sm:px-6'>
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
              <div>
                <h2 className='text-sm font-bold text-gray-900'>
                  Find your materials
                </h2>
                <p className='text-[11px] text-gray-500'>
                  Three quick steps — results update instantly below.
                </p>
              </div>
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
                placeholder='Choose a level…'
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
                placeholder={
                  levelSlug ? 'Choose a course…' : 'Choose a level first'
                }
                disabled={!levelSlug}
              />
            </div>

            <div className='space-y-3'>
              <StepHeader
                number='3'
                title='Semester / Year'
                subtitle='Filter to your current term'
                active={Boolean(courseSlug) && !periodSlug}
                complete={Boolean(periodSlug)}
              />
              <FilterSelect
                label='Select semester or year'
                value={periodSlug}
                onChange={selectPeriod}
                options={periods}
                placeholder={
                  courseSlug
                    ? loadingMaterials
                      ? 'Loading terms…'
                      : 'All terms'
                    : 'Choose a course first'
                }
                disabled={!courseSlug || loadingMaterials}
              />
            </div>
          </div>

          {/* Breadcrumb of the current selection */}
          {(selectedLevel || selectedCourse || selectedPeriod) && (
            <div className='mt-5 flex flex-wrap items-center gap-2 border-t border-gray-100 pt-4 text-[11px] font-semibold text-gray-500'>
              <LibraryBig size={13} className='text-brand' />
              <button
                type='button'
                onClick={() => {
                  setCourseSlug('')
                  setPeriodSlug('')
                  setMaterials([])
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
                      setPeriodSlug('')
                    }}
                    className='hover:text-brand'
                  >
                    {selectedCourse.title}
                  </button>
                </>
              ) : null}
              {selectedPeriod ? (
                <>
                  <ChevronRight size={12} />
                  <span className='text-brand'>{selectedPeriod}</span>
                </>
              ) : null}
            </div>
          )}
        </section>

        {/* Results */}
        <section className='mt-6' aria-label='Study materials'>
          <div className='mb-4 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between'>
            <div>
              <h2 className='text-lg font-extrabold text-gray-900'>
                {selectedCourse
                  ? `${selectedCourse.title} materials`
                  : 'Study resources'}
              </h2>
              <p
                className={`mt-1 text-xs ${
                  loadingMaterials ? 'text-brand' : 'text-gray-500'
                }`}
                aria-live='polite'
              >
                {loadingMaterials ? (
                  <span className='inline-flex items-center gap-1.5'>
                    <Loader2 size={12} className='animate-spin' /> {statusTitle}
                  </span>
                ) : (
                  `${statusTitle} · ${statusText}`
                )}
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
                  disabled={!selectedCourse}
                  placeholder='Search resources…'
                  aria-label='Search resources'
                  className='h-10 w-full rounded-xl border border-gray-200 bg-white pl-9 pr-3 text-xs outline-none transition focus:border-brand focus:ring-4 focus:ring-brand/10 disabled:bg-gray-50'
                />
              </div>
              {resourceOptions.length > 1 ? (
                <div className='relative w-full sm:w-44'>
                  <select
                    value={typeFilter}
                    onChange={(event) => setTypeFilter(event.target.value)}
                    aria-label='Filter by resource type'
                    disabled={!selectedCourse}
                    className='h-10 w-full appearance-none rounded-xl border border-gray-200 bg-white px-3 pr-8 text-xs font-semibold text-gray-700 outline-none transition focus:border-brand focus:ring-4 focus:ring-brand/10 disabled:bg-gray-50'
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

          {loadingMaterials ? (
            <div className='space-y-3'>
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className='h-24 animate-pulse rounded-2xl border border-gray-100 bg-white'
                />
              ))}
            </div>
          ) : visibleMaterials.length ? (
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
                {selectedCourse ? (
                  <FileText size={24} />
                ) : (
                  <LibraryBig size={24} />
                )}
              </span>
              <h3 className='text-sm font-bold text-gray-800'>{statusTitle}</h3>
              <p className='mx-auto mt-1 max-w-sm text-xs text-gray-500'>
                {statusText}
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

        <p className='mt-8 flex items-center justify-center gap-1.5 text-center text-[11px] text-gray-400'>
          <ExternalLink size={11} /> Resources are provided for study and exam
          preparation. Open files in a new tab.
        </p>
      </div>
    </main>
  )
}
