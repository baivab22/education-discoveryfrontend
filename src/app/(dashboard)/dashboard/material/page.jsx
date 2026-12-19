'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import {
  BookOpen,
  Check,
  ChevronDown,
  ChevronRight,
  CirclePlus,
  Crown,
  Edit2,
  FileDown,
  FileText,
  GripVertical,
  Layers3,
  Loader2,
  PencilLine,
  Plus,
  RotateCcw,
  Trash2,
  X
} from 'lucide-react'
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors
} from '@dnd-kit/core'
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { useToast } from '@/hooks/use-toast'
import { authFetch } from '@/app/utils/authFetch'
import ConfirmationDialog from '@/ui/molecules/ConfirmationDialog'
import Skeleton from 'react-loading-skeleton'
import 'react-loading-skeleton/dist/skeleton.css'
import { usePageHeading } from '@/contexts/PageHeadingContext'
import FileUpload from '../colleges/FileUpload'
import { Label } from '@/ui/shadcn/label'
import { Input } from '@/ui/shadcn/input'
import { Textarea } from '@/ui/shadcn/textarea'
import {
  RESOURCE_TYPES,
  STANDARD_PERIODS,
  normalizePeriod,
  resourceLabel
} from './constants'

function SortableResource({ item, onEdit, onDelete }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging
  } = useSortable({ id: String(item.id) })

  return (
    <div
      ref={setNodeRef}
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.45 : 1
      }}
      className='group flex items-center gap-3 border-b border-gray-100 py-3.5 last:border-b-0'
    >
      <button
        type='button'
        {...attributes}
        {...listeners}
        aria-label={`Reorder ${item.title}`}
        className='cursor-grab touch-none rounded p-1 text-gray-300 hover:text-gray-600 active:cursor-grabbing'
      >
        <GripVertical size={16} />
      </button>
      <span className='flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand'>
        <FileText size={16} />
      </span>
      <div className='min-w-0 flex-1'>
        <div className='flex flex-wrap items-center gap-2'>
          <p className='truncate text-sm font-semibold text-gray-800'>
            {item.title}
          </p>
          <span className='shrink-0 rounded bg-gray-100 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-gray-500'>
            {resourceLabel(item.resource_type, item)}
          </span>
          {item.is_premium ? (
            <span className='inline-flex shrink-0 items-center gap-1 rounded bg-violet-50 px-1.5 py-0.5 text-[10px] font-bold text-violet-600'>
              <Crown size={10} /> Premium
            </span>
          ) : null}
        </div>
        <p className='mt-1 truncate text-xs text-gray-400'>
          {item.description ||
            (item.file_url ? item.file_url : 'No description added')}
        </p>
      </div>
      <button
        type='button'
        onClick={() => onEdit(item)}
        aria-label={`Edit ${item.title}`}
        className='rounded-lg p-2 text-gray-400 hover:bg-gray-100 hover:text-brand'
      >
        <Edit2 size={15} />
      </button>
      <button
        type='button'
        onClick={() => onDelete(item.id)}
        aria-label={`Delete ${item.title}`}
        className='rounded-lg p-2 text-gray-400 hover:bg-red-50 hover:text-red-600'
      >
        <Trash2 size={15} />
      </button>
    </div>
  )
}

function Step({
  number,
  label,
  subtitle,
  icon: Icon,
  active,
  complete,
  children,
  actions
}) {
  return (
    <div
      className={`rounded-2xl border bg-white p-4 transition-all sm:p-5 ${
        active
          ? 'border-brand/40 shadow-[0_12px_30px_-24px_rgba(12,38,44,0.4)] ring-4 ring-brand/5'
          : 'border-gray-200'
      }`}
      aria-current={active ? 'step' : undefined}
    >
      <div className='mb-3 flex items-start gap-3'>
        <span
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
            complete
              ? 'bg-brand text-white'
              : active
                ? 'bg-brand text-white'
                : 'bg-gray-100 text-gray-400'
          }`}
        >
          {complete ? <Check size={14} /> : number}
        </span>
        <div className='min-w-0 flex-1'>
          <div className='flex flex-wrap items-center gap-2'>
            <h2 className='text-sm font-bold text-gray-900'>{label}</h2>
            {Icon ? (
              <Icon size={14} className='text-brand' aria-hidden />
            ) : null}
          </div>
          <p className='mt-0.5 text-[11px] text-gray-500'>{subtitle}</p>
        </div>
        {actions}
      </div>
      {children}
    </div>
  )
}

function Picker({ label, value, onChange, options, placeholder, disabled }) {
  return (
    <div className='relative'>
      <select
        aria-label={label}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        disabled={disabled}
        className='h-11 w-full appearance-none rounded-xl border border-gray-200 bg-white px-3.5 pr-9 text-sm font-medium text-gray-800 outline-none transition focus:border-brand focus:ring-4 focus:ring-brand/10 disabled:cursor-not-allowed disabled:bg-gray-50 disabled:text-gray-400'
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
        className='pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400'
        aria-hidden
      />
    </div>
  )
}

export default function MaterialDashboard() {
  const { toast } = useToast()
  const { setHeading } = usePageHeading()

  const [levels, setLevels] = useState([])
  const [selectedLevelId, setSelectedLevelId] = useState('')
  const [selectedCourseId, setSelectedCourseId] = useState('')
  const [selectedPeriod, setSelectedPeriod] = useState('')
  const [materialsByCourse, setMaterialsByCourse] = useState({})
  const [loadingLevels, setLoadingLevels] = useState(true)
  const [loadingMaterials, setLoadingMaterials] = useState(false)

  const [isAddingLevel, setIsAddingLevel] = useState(false)
  const [isAddingCourse, setIsAddingCourse] = useState(false)
  const [isAddingPeriod, setIsAddingPeriod] = useState(false)
  const [newCategoryTitle, setNewCategoryTitle] = useState('')
  const [editingCategory, setEditingCategory] = useState(null)
  const [categoryTitle, setCategoryTitle] = useState('')
  const [customPeriods, setCustomPeriods] = useState([])
  const [periodInput, setPeriodInput] = useState('')

  const [editingMaterial, setEditingMaterial] = useState(null)
  const [showMaterialForm, setShowMaterialForm] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [savingCategory, setSavingCategory] = useState(false)
  const [savingOrder, setSavingOrder] = useState(false)

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  )

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitting }
  } = useForm({
    defaultValues: {
      title: '',
      file_url: '',
      description: '',
      resource_type: 'CHAPTERS',
      is_premium: false
    }
  })

  const selectedLevel = useMemo(
    () =>
      levels.find((level) => String(level.id) === String(selectedLevelId)) ||
      null,
    [levels, selectedLevelId]
  )
  const courses = selectedLevel?.subcategories || []
  const selectedCourse = useMemo(
    () =>
      courses.find(
        (course) => String(course.id) === String(selectedCourseId)
      ) || null,
    [courses, selectedCourseId]
  )
  const courseMaterials = materialsByCourse[selectedCourseId] || []

  // Standard terms + every term actually used by a resource in this course.
  // Custom terms therefore persist on the material itself instead of living
  // only in component state.
  const periodOptions = useMemo(
    () =>
      [
        ...new Set([
          ...STANDARD_PERIODS,
          ...customPeriods,
          ...courseMaterials.map((item) => normalizePeriod(item.period))
        ])
      ].filter(Boolean),
    [courseMaterials, customPeriods]
  )

  const visibleMaterials = useMemo(
    () =>
      courseMaterials
        .filter((item) => normalizePeriod(item.period) === selectedPeriod)
        .sort((a, b) => (a.position || 0) - (b.position || 0)),
    [courseMaterials, selectedPeriod]
  )

  const fetchLevels = useCallback(async () => {
    try {
      setLoadingLevels(true)
      const res = await authFetch(
        `${process.env.baseUrl}/materials?type=MATERIAL&depth=2`
      )
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const data = await res.json()
      setLevels(data.data || [])
    } catch {
      toast({
        title: 'Error',
        description: 'Failed to load levels',
        variant: 'destructive'
      })
    } finally {
      setLoadingLevels(false)
    }
  }, [toast])

  const fetchMaterials = useCallback(
    async (courseId) => {
      try {
        setLoadingMaterials(true)
        const res = await authFetch(
          `${process.env.baseUrl}/materials/topic/${courseId}`
        )
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        const data = await res.json()
        setMaterialsByCourse((previous) => ({
          ...previous,
          [courseId]: data.materials || data.items || data.data || []
        }))
      } catch {
        toast({
          title: 'Error',
          description: 'Failed to load resources for this course',
          variant: 'destructive'
        })
      } finally {
        setLoadingMaterials(false)
      }
    },
    [toast]
  )

  useEffect(() => {
    setHeading('Material Management')
    fetchLevels()
    return () => setHeading(null)
  }, [fetchLevels, setHeading])

  const selectLevel = (levelId) => {
    setSelectedLevelId(levelId)
    setSelectedCourseId('')
    setSelectedPeriod('')
    setCustomPeriods([])
    setShowMaterialForm(false)
    setIsAddingPeriod(false)
    setEditingCategory(null)
  }

  const selectCourse = (courseId) => {
    setSelectedCourseId(courseId)
    setSelectedPeriod('')
    setCustomPeriods([])
    setShowMaterialForm(false)
    setIsAddingPeriod(false)
    setEditingCategory(null)
    if (courseId && !materialsByCourse[courseId]) fetchMaterials(courseId)
  }

  const selectPeriod = (value) => {
    if (value === '__add_period__') {
      setIsAddingPeriod(true)
      setPeriodInput('')
      setShowMaterialForm(false)
      return
    }
    setSelectedPeriod(value)
    setIsAddingPeriod(false)
    setShowMaterialForm(false)
    setEditingMaterial(null)
  }

  const saveCustomPeriod = () => {
    const period = periodInput.trim().replace(/\s+/g, ' ')
    if (!period) return
    setCustomPeriods((previous) => [...new Set([...previous, period])])
    setSelectedPeriod(period)
    setIsAddingPeriod(false)
    setPeriodInput('')
  }

  const addCategory = async (type) => {
    const title = newCategoryTitle.trim()
    if (!title || (type === 'L2' && !selectedLevel)) return

    try {
      setSavingCategory(true)
      const res = await authFetch(`${process.env.baseUrl}/category`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          type: 'MATERIAL',
          parent_id: type === 'L2' ? selectedLevel.id : null
        })
      })
      const result = await res.json()
      const created = result?.data
      if (!res.ok || !created?.id)
        throw new Error(result?.message || `HTTP ${res.status}`)

      if (type === 'L1') {
        const newLevel = { ...created, subcategories: [] }
        setLevels((previous) => [...previous, newLevel])
        selectLevel(String(newLevel.id))
        setIsAddingLevel(false)
      } else {
        const newCourse = { ...created, subcategories: [] }
        setLevels((previous) =>
          previous.map((level) =>
            String(level.id) === String(selectedLevel.id)
              ? {
                  ...level,
                  subcategories: [...(level.subcategories || []), newCourse]
                }
              : level
          )
        )
        setSelectedCourseId(String(newCourse.id))
        setSelectedPeriod('')
        setIsAddingCourse(false)
      }
      setNewCategoryTitle('')
      toast({
        title: 'Success',
        description: `${type === 'L1' ? 'Level' : 'Course'} added`
      })
    } catch (error) {
      toast({
        title: 'Error',
        description: error.message || 'Failed to add category',
        variant: 'destructive'
      })
    } finally {
      setSavingCategory(false)
    }
  }

  const saveCategoryTitle = async () => {
    if (!editingCategory || !categoryTitle.trim()) return
    try {
      const res = await authFetch(
        `${process.env.baseUrl}/category?category_id=${editingCategory.id}`,
        {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ title: categoryTitle.trim() })
        }
      )
      const result = await res.json()
      if (!res.ok) throw new Error(result?.message || `HTTP ${res.status}`)
      const updated = result?.data || {
        ...editingCategory,
        title: categoryTitle.trim()
      }
      setLevels((previous) =>
        previous.map((level) => {
          if (String(level.id) === String(editingCategory.id)) {
            return { ...level, title: updated.title }
          }
          return {
            ...level,
            subcategories: (level.subcategories || []).map((course) =>
              String(course.id) === String(editingCategory.id)
                ? { ...course, title: updated.title }
                : course
            )
          }
        })
      )
      setEditingCategory(null)
      toast({ title: 'Success', description: 'Name updated' })
    } catch (error) {
      toast({
        title: 'Error',
        description: error.message || 'Failed to update name',
        variant: 'destructive'
      })
    }
  }

  const saveMaterial = async (formData) => {
    if (!selectedCourseId || !selectedPeriod) {
      toast({
        title: 'Select a course period',
        description:
          'Choose a level, course, and semester or year before adding resources.',
        variant: 'destructive'
      })
      return
    }
    try {
      const payload = {
        title: formData.title.trim(),
        file_url: formData.file_url,
        description: formData.description?.trim() || '',
        category_id: selectedCourseId,
        period: selectedPeriod,
        resource_type: formData.resource_type || 'CHAPTERS',
        is_premium: Boolean(formData.is_premium)
      }
      const base = (process.env.baseUrl || '').replace(/\/+$/, '')
      const url = editingMaterial
        ? `${base}/materials/${editingMaterial.id}`
        : `${base}/materials`
      const res = await authFetch(url, {
        method: editingMaterial ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })
      const result = await res.json()
      if (!res.ok)
        throw new Error(
          result?.message || result?.error || `HTTP ${res.status}`
        )
      const saved = result?.data || result
      if (saved?.period) setSelectedPeriod(normalizePeriod(saved.period))
      setMaterialsByCourse((previous) => {
        const current = previous[selectedCourseId] || []
        return {
          ...previous,
          [selectedCourseId]: editingMaterial
            ? current.map((item) =>
                String(item.id) === String(editingMaterial.id) ? saved : item
              )
            : [...current, saved]
        }
      })
      setShowMaterialForm(false)
      setEditingMaterial(null)
      reset()
      toast({
        title: 'Success',
        description: `Resource ${editingMaterial ? 'updated' : 'added'}`
      })
    } catch (error) {
      toast({
        title: 'Error',
        description: error.message || 'Failed to save resource',
        variant: 'destructive'
      })
    }
  }

  const editMaterial = (item) => {
    setEditingMaterial(item)
    setSelectedPeriod(normalizePeriod(item.period))
    reset({
      title: item.title || '',
      file_url: item.file_url || '',
      description: item.description || '',
      resource_type: item.resource_type || 'CHAPTERS',
      is_premium: Boolean(item.is_premium)
    })
    setShowMaterialForm(true)
  }

  const deleteItem = async () => {
    if (!deleteTarget) return
    const { id, type } = deleteTarget
    try {
      const url =
        type === 'L3'
          ? `${process.env.baseUrl}/materials/${id}`
          : `${process.env.baseUrl}/category?category_id=${id}`
      const res = await authFetch(url, { method: 'DELETE' })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)

      if (type === 'L1') {
        setLevels((previous) =>
          previous.filter((level) => String(level.id) !== String(id))
        )
        if (String(selectedLevelId) === String(id)) {
          setSelectedLevelId('')
          setSelectedCourseId('')
          setSelectedPeriod('')
        }
      } else if (type === 'L2') {
        setLevels((previous) =>
          previous.map((level) => ({
            ...level,
            subcategories: (level.subcategories || []).filter(
              (course) => String(course.id) !== String(id)
            )
          }))
        )
        if (String(selectedCourseId) === String(id)) {
          setSelectedCourseId('')
          setSelectedPeriod('')
        }
      } else {
        setMaterialsByCourse((previous) => ({
          ...previous,
          [selectedCourseId]: (previous[selectedCourseId] || []).filter(
            (item) => String(item.id) !== String(id)
          )
        }))
      }
      toast({ title: 'Deleted', description: 'The item has been deleted.' })
    } catch (error) {
      toast({
        title: 'Error',
        description: error.message || 'Failed to delete item',
        variant: 'destructive'
      })
    } finally {
      setDeleteTarget(null)
    }
  }

  const reorderMaterials = async ({ active, over }) => {
    if (!over || String(active.id) === String(over.id) || !selectedCourseId)
      return
    const oldIndex = visibleMaterials.findIndex(
      (item) => String(item.id) === String(active.id)
    )
    const newIndex = visibleMaterials.findIndex(
      (item) => String(item.id) === String(over.id)
    )
    if (oldIndex < 0 || newIndex < 0) return

    const reordered = arrayMove(visibleMaterials, oldIndex, newIndex)
    let nextIndex = 0
    const updated = courseMaterials.map((item) =>
      normalizePeriod(item.period) === selectedPeriod
        ? reordered[nextIndex++]
        : item
    )
    setMaterialsByCourse((previous) => ({
      ...previous,
      [selectedCourseId]: updated
    }))
    try {
      setSavingOrder(true)
      const res = await authFetch(
        `${process.env.baseUrl}/materials/material-order`,
        {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            context: 'MATERIAL',
            parent_id: selectedCourseId,
            positions: reordered.map((item) => item.id)
          })
        }
      )
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
    } catch (error) {
      toast({
        title: 'Error',
        description: error.message || 'Could not save resource order',
        variant: 'destructive'
      })
      fetchMaterials(selectedCourseId)
    } finally {
      setSavingOrder(false)
    }
  }

  const cancelMaterialForm = () => {
    setShowMaterialForm(false)
    setEditingMaterial(null)
    reset()
  }

  const resetAll = () => {
    selectLevel('')
    setIsAddingLevel(false)
    setIsAddingCourse(false)
    setIsAddingPeriod(false)
    setEditingCategory(null)
  }

  return (
    <main
      className='min-h-[calc(100vh-100px)] bg-[#F7FAF9] px-4 py-6 text-gray-800 sm:px-7'
      style={{ fontFamily: '"__siteFont_cba734","__siteFont_Fallback_cba734"' }}
    >
      <div className='mx-auto max-w-6xl'>
        <header className='mb-6 flex flex-wrap items-end justify-between gap-3'>
          <div>
            <h1 className='text-xl font-bold tracking-tight text-gray-900'>
              Material Management
            </h1>
            <p className='mt-1 text-sm text-gray-500'>
              Follow the steps: level → course → semester/year → resources.
            </p>
          </div>
          {(selectedLevel || selectedCourse || selectedPeriod) && (
            <button
              type='button'
              onClick={resetAll}
              className='inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs font-semibold text-gray-500 transition hover:border-brand/40 hover:text-brand'
            >
              <RotateCcw size={13} /> Start over
            </button>
          )}
        </header>

        {/* One place for all three filters */}
        <div className='grid gap-4 lg:grid-cols-3'>
          <Step
            number='1'
            label='Level'
            subtitle='Program or class (e.g. Bachelor of Science)'
            icon={Layers3}
            active={!selectedLevelId}
            complete={Boolean(selectedLevelId)}
            actions={
              <button
                type='button'
                onClick={() => {
                  setIsAddingLevel((v) => !v)
                  setIsAddingCourse(false)
                  setEditingCategory(null)
                }}
                className='inline-flex items-center gap-1 text-[11px] font-bold text-brand hover:underline'
              >
                <Plus size={12} /> Add level
              </button>
            }
          >
            <Picker
              label='Level'
              value={selectedLevelId}
              onChange={selectLevel}
              disabled={loadingLevels}
              placeholder={loadingLevels ? 'Loading levels…' : 'Choose a level'}
              options={levels.map((level) => ({
                value: level.id,
                label: level.title
              }))}
            />
          </Step>

          <Step
            number='2'
            label='Course / subject'
            subtitle='Subject that belongs to the selected level'
            icon={BookOpen}
            active={Boolean(selectedLevelId) && !selectedCourseId}
            complete={Boolean(selectedCourseId)}
            actions={
              selectedLevel ? (
                <button
                  type='button'
                  onClick={() => {
                    setIsAddingCourse((v) => !v)
                    setIsAddingLevel(false)
                    setEditingCategory(null)
                  }}
                  className='inline-flex items-center gap-1 text-[11px] font-bold text-brand hover:underline'
                >
                  <Plus size={12} /> Add course
                </button>
              ) : null
            }
          >
            <Picker
              label='Course'
              value={selectedCourseId}
              onChange={selectCourse}
              disabled={!selectedLevelId}
              placeholder={
                selectedLevelId ? 'Choose a course' : 'Choose a level first'
              }
              options={courses.map((course) => ({
                value: course.id,
                label: course.title
              }))}
            />
          </Step>

          <Step
            number='3'
            label='Semester / year'
            subtitle='Where the resources will be saved'
            icon={CirclePlus}
            active={Boolean(selectedCourseId) && !selectedPeriod}
            complete={Boolean(selectedPeriod)}
            actions={
              selectedCourseId ? (
                <button
                  type='button'
                  onClick={() => {
                    setIsAddingPeriod((v) => !v)
                    setPeriodInput('')
                    setShowMaterialForm(false)
                  }}
                  className='inline-flex items-center gap-1 text-[11px] font-bold text-brand hover:underline'
                >
                  <Plus size={12} /> Custom term
                </button>
              ) : null
            }
          >
            <Picker
              label='Semester or year'
              value={selectedPeriod}
              onChange={selectPeriod}
              disabled={!selectedCourseId}
              placeholder={
                selectedCourseId
                  ? loadingMaterials
                    ? 'Loading terms…'
                    : 'Choose a semester or year'
                  : 'Choose a course first'
              }
              options={[
                ...periodOptions.map((period) => ({
                  value: period,
                  label: period
                })),
                { value: '__add_period__', label: '＋ Add a custom term…' }
              ]}
            />
          </Step>
        </div>

        {/* Selection summary */}
        {(selectedLevel || selectedCourse || selectedPeriod) && (
          <div className='mt-4 flex flex-wrap items-center gap-2 rounded-xl border border-brand/15 bg-brand-soft/50 px-4 py-3 text-xs font-semibold text-gray-600'>
            <span className='text-brand'>Current selection</span>
            <ChevronRight size={13} />
            <span>{selectedLevel?.title || '—'}</span>
            <ChevronRight size={13} />
            <span>{selectedCourse?.title || '—'}</span>
            <ChevronRight size={13} />
            <span className='text-brand'>{selectedPeriod || '—'}</span>
            {selectedLevel && (
              <button
                type='button'
                onClick={() => {
                  setEditingCategory(selectedLevel)
                  setCategoryTitle(selectedLevel.title)
                }}
                aria-label='Rename level'
                className='ml-1 rounded p-1 text-gray-400 hover:bg-white hover:text-brand'
              >
                <PencilLine size={13} />
              </button>
            )}
            {selectedCourse && (
              <button
                type='button'
                onClick={() => {
                  setEditingCategory(selectedCourse)
                  setCategoryTitle(selectedCourse.title)
                }}
                aria-label='Rename course'
                className='rounded p-1 text-gray-400 hover:bg-white hover:text-brand'
              >
                <PencilLine size={13} />
              </button>
            )}
            {selectedLevel && (
              <button
                type='button'
                onClick={() =>
                  setDeleteTarget({ id: selectedLevel.id, type: 'L1' })
                }
                aria-label='Delete level'
                className='rounded p-1 text-gray-400 hover:bg-white hover:text-red-600'
              >
                <Trash2 size={13} />
              </button>
            )}
            {selectedCourse && (
              <button
                type='button'
                onClick={() =>
                  setDeleteTarget({ id: selectedCourse.id, type: 'L2' })
                }
                aria-label='Delete course'
                className='rounded p-1 text-gray-400 hover:bg-white hover:text-red-600'
              >
                <Trash2 size={13} />
              </button>
            )}
          </div>
        )}

        {/* Inline editor for level / course / custom term */}
        {(isAddingLevel ||
          isAddingCourse ||
          isAddingPeriod ||
          editingCategory) && (
          <div className='mt-3 flex flex-wrap items-end gap-2 rounded-xl border border-gray-200 bg-white p-4'>
            <div className='min-w-[220px] flex-1'>
              <label className='mb-1.5 block text-xs font-semibold text-gray-600'>
                {editingCategory
                  ? `Rename ${levels.some((level) => String(level.id) === String(editingCategory.id)) ? 'level' : 'course'}`
                  : isAddingPeriod
                    ? 'New semester / year'
                    : isAddingLevel
                      ? 'New level'
                      : 'New course / subject'}
              </label>
              <input
                autoFocus
                value={
                  editingCategory
                    ? categoryTitle
                    : isAddingPeriod
                      ? periodInput
                      : newCategoryTitle
                }
                onChange={(event) =>
                  editingCategory
                    ? setCategoryTitle(event.target.value)
                    : isAddingPeriod
                      ? setPeriodInput(event.target.value)
                      : setNewCategoryTitle(event.target.value)
                }
                onKeyDown={(event) => {
                  if (event.key !== 'Enter') return
                  event.preventDefault()
                  if (editingCategory) saveCategoryTitle()
                  else if (isAddingPeriod) saveCustomPeriod()
                  else addCategory(isAddingLevel ? 'L1' : 'L2')
                }}
                placeholder={
                  isAddingPeriod ? 'e.g. Semester 7 or Year 4' : 'Enter a name'
                }
                className='w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/10'
              />
            </div>
            <button
              type='button'
              onClick={() => {
                if (editingCategory) saveCategoryTitle()
                else if (isAddingPeriod) saveCustomPeriod()
                else addCategory(isAddingLevel ? 'L1' : 'L2')
              }}
              disabled={savingCategory}
              className='inline-flex h-10 items-center gap-2 rounded-lg bg-brand px-4 text-sm font-semibold text-white hover:bg-brand-dark disabled:opacity-50'
            >
              {savingCategory ? (
                <Loader2 size={15} className='animate-spin' />
              ) : (
                <Check size={15} />
              )}
              Save
            </button>
            <button
              type='button'
              onClick={() => {
                setIsAddingLevel(false)
                setIsAddingCourse(false)
                setIsAddingPeriod(false)
                setEditingCategory(null)
                setNewCategoryTitle('')
                setPeriodInput('')
              }}
              aria-label='Cancel'
              className='inline-flex h-10 items-center rounded-lg border border-gray-200 px-3 text-gray-500 hover:bg-gray-50'
            >
              <X size={16} />
            </button>
          </div>
        )}

        {/* Resources for the exact selection */}
        <section className='mt-6 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm'>
          <div className='flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 p-4 sm:p-5'>
            <div className='min-w-0'>
              <h2 className='font-bold text-gray-900'>
                {selectedCourse && selectedPeriod
                  ? `${selectedCourse.title} · ${selectedPeriod}`
                  : 'Resources'}
              </h2>
              <p className='mt-1 text-xs text-gray-500'>
                {selectedCourse && selectedPeriod
                  ? `${visibleMaterials.length} resource${visibleMaterials.length === 1 ? '' : 's'} for this selection`
                  : 'Pick a level, course, and semester/year above to manage its resources.'}
              </p>
            </div>
            <button
              type='button'
              disabled={!selectedCourse || !selectedPeriod}
              onClick={() => {
                setEditingMaterial(null)
                reset()
                setShowMaterialForm((value) => !value)
              }}
              className='inline-flex items-center gap-2 rounded-lg bg-brand px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-40'
            >
              {showMaterialForm ? <X size={16} /> : <Plus size={16} />}
              {showMaterialForm ? 'Close form' : 'Add resource'}
            </button>
          </div>

          {showMaterialForm && selectedCourse && selectedPeriod ? (
            <form
              onSubmit={handleSubmit(saveMaterial)}
              className='m-4 rounded-xl border border-brand/20 bg-brand-soft/20 p-4 sm:m-5'
            >
              <div className='mb-4 flex flex-wrap items-center justify-between gap-2'>
                <h3 className='font-semibold text-gray-800'>
                  {editingMaterial ? 'Edit resource' : 'New resource'}
                </h3>
                <span className='rounded-full bg-brand px-3 py-1 text-[10px] font-bold text-white'>
                  {selectedLevel?.title} / {selectedCourse.title} /{' '}
                  {selectedPeriod}
                </span>
              </div>
              <div className='grid gap-4 sm:grid-cols-2'>
                <div className='sm:col-span-2'>
                  <Label required>Title</Label>
                  <Input
                    {...register('title', {
                      required: 'Title is required',
                      minLength: {
                        value: 3,
                        message: 'Enter at least 3 characters'
                      }
                    })}
                    placeholder='e.g. Introduction to Economics'
                  />
                  {errors.title ? (
                    <p className='mt-1 text-xs text-red-600'>
                      {errors.title.message}
                    </p>
                  ) : null}
                </div>
                <div className='sm:col-span-2'>
                  <Label>File</Label>
                  <Controller
                    name='file_url'
                    control={control}
                    render={({ field }) => (
                      <FileUpload
                        label='Upload resource'
                        defaultPreview={field.value}
                        accept='application/pdf,image/*,.docx,.doc'
                        onUploadComplete={field.onChange}
                        autoUpload
                      />
                    )}
                  />
                </div>
                <div className='sm:col-span-2'>
                  <Label>Description</Label>
                  <Textarea
                    {...register('description')}
                    placeholder='Optional description'
                    className='min-h-[80px] w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/10'
                  />
                </div>
                <div>
                  <Label>Material category</Label>
                  <div className='relative'>
                    <select
                      {...register('resource_type')}
                      className='mt-1 h-10 w-full appearance-none rounded-lg border border-gray-200 bg-white px-3 pr-8 text-sm outline-none focus:border-brand'
                    >
                      {RESOURCE_TYPES.map((type) => (
                        <option key={type.value} value={type.value}>
                          {type.label}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      size={14}
                      className='pointer-events-none absolute right-3 top-1/2 mt-0.5 -translate-y-1/2 text-gray-400'
                      aria-hidden
                    />
                  </div>
                </div>
                <Controller
                  name='is_premium'
                  control={control}
                  render={({ field }) => (
                    <label className='flex cursor-pointer items-center gap-2 self-end pb-2 text-sm text-gray-700'>
                      <input
                        type='checkbox'
                        checked={Boolean(field.value)}
                        onChange={(event) =>
                          field.onChange(event.target.checked)
                        }
                        className='h-4 w-4 accent-brand'
                      />
                      <Crown size={15} className='text-violet-500' /> Premium
                      resource
                    </label>
                  )}
                />
              </div>
              <div className='mt-4 flex justify-end gap-2'>
                <button
                  type='button'
                  onClick={cancelMaterialForm}
                  className='rounded-lg border border-gray-200 px-4 py-2 text-sm text-gray-600 hover:bg-white'
                >
                  Cancel
                </button>
                <button
                  type='submit'
                  disabled={isSubmitting}
                  className='inline-flex items-center gap-2 rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brand-dark disabled:opacity-50'
                >
                  {isSubmitting ? (
                    <Loader2 size={15} className='animate-spin' />
                  ) : null}
                  {editingMaterial ? 'Save changes' : 'Publish resource'}
                </button>
              </div>
            </form>
          ) : null}

          <div className='p-4 sm:p-5'>
            {!selectedLevel ? (
              <p className='py-12 text-center text-sm text-gray-500'>
                Choose a level to get started.
              </p>
            ) : !selectedCourse ? (
              <p className='py-12 text-center text-sm text-gray-500'>
                Choose a course or subject to continue.
              </p>
            ) : !selectedPeriod ? (
              <p className='py-12 text-center text-sm text-gray-500'>
                Choose a semester or year to view its resources.
              </p>
            ) : loadingMaterials ? (
              <div className='space-y-3'>
                <Skeleton height={54} count={3} />
              </div>
            ) : visibleMaterials.length ? (
              <DndContext
                sensors={sensors}
                collisionDetection={closestCenter}
                onDragEnd={reorderMaterials}
              >
                <SortableContext
                  items={visibleMaterials.map((item) => String(item.id))}
                  strategy={verticalListSortingStrategy}
                >
                  <div className='divide-y divide-gray-100'>
                    {visibleMaterials.map((item) => (
                      <SortableResource
                        key={item.id}
                        item={item}
                        onEdit={editMaterial}
                        onDelete={(id) => setDeleteTarget({ id, type: 'L3' })}
                      />
                    ))}
                  </div>
                </SortableContext>
              </DndContext>
            ) : (
              <div className='py-12 text-center'>
                <span className='mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-soft text-brand'>
                  <FileDown size={22} />
                </span>
                <p className='text-sm font-semibold text-gray-700'>
                  No resources for {selectedPeriod} yet.
                </p>
                <p className='mt-1 text-xs text-gray-500'>
                  Add a resource above — students will see it instantly under{' '}
                  {selectedCourse.title} · {selectedPeriod}.
                </p>
                <button
                  type='button'
                  onClick={() => {
                    setEditingMaterial(null)
                    reset()
                    setShowMaterialForm(true)
                  }}
                  className='mt-4 inline-flex items-center gap-1.5 rounded-lg bg-brand px-4 py-2 text-xs font-bold text-white hover:bg-brand-dark'
                >
                  <Plus size={13} /> Add the first resource
                </button>
              </div>
            )}
            {savingOrder ? (
              <p className='mt-2 text-right text-xs text-gray-400'>
                Saving order…
              </p>
            ) : null}
          </div>
        </section>
      </div>

      <ConfirmationDialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={deleteItem}
        title='Confirm deletion'
        message='Are you sure you want to delete this? This action cannot be undone.'
        confirmText='Delete'
        cancelText='Cancel'
      />
    </main>
  )
}
