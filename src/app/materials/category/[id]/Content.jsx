'use client'

import { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { Search } from 'lucide-react'
import { getMaterialsByCategory } from '../../action'
import MaterialsGrid from '../../components/MaterialsGrid'
import Pagination from '../../../blogs/components/Pagination'
import {
  BackLink,
  DetailChip,
  DetailContainer,
  DetailPage,
  DetailSection
} from '@/ui/organisms/detail'

const MaterialsCategoryContent = ({
  categoryIdFromUrl,
  initialCategoryName,
  categories
}) => {
  const router = useRouter()
  const isLoadingRef = useRef(false)

  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    hasNextPage: false,
    hasPreviousPage: false
  })
  const [materials, setMaterials] = useState([])
  const [selectedCategory, setSelectedCategory] = useState(categoryIdFromUrl)
  const [selectedCategoryName, setSelectedCategoryName] =
    useState(initialCategoryName)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [debouncedSearch, setDebouncedSearch] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [activeTab, setActiveTab] = useState('free') // 'free' | 'premium'

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(searchTerm)
    }, 500)
    return () => clearTimeout(handler)
  }, [searchTerm])

  const prevCategoryRef = useRef(null)
  const prevSearchRef = useRef(null)
  const prevTabRef = useRef(null)

  useEffect(() => {
    if (!selectedCategory) {
      setMaterials([])
      setLoading(false)
      return
    }

    const categoryChanged = prevCategoryRef.current !== selectedCategory
    const searchChanged = prevSearchRef.current !== debouncedSearch
    const tabChanged = prevTabRef.current !== activeTab

    if (categoryChanged || searchChanged || tabChanged) {
      setMaterials([])
      setPagination((prev) => ({ ...prev, currentPage: 1 }))
      prevCategoryRef.current = selectedCategory
      prevSearchRef.current = debouncedSearch
      prevTabRef.current = activeTab
      loadPageNumber(1)
    } else {
      loadPageNumber(pagination.currentPage)
    }
  }, [pagination.currentPage, debouncedSearch, selectedCategory, activeTab])

  const loadPageNumber = async (page) => {
    if (!selectedCategory) return
    if (isLoadingRef.current) return

    isLoadingRef.current = true
    setLoading(true)
    setError(null)
    try {
      const isPremium = activeTab === 'premium'
      const response = await getMaterialsByCategory(
        page,
        debouncedSearch,
        selectedCategory,
        isPremium
      )
      if (response && response.pagination) {
        setMaterials(response.materials)
        setPagination((prev) => ({ ...prev, ...response.pagination }))
      }
    } catch (error) {
      setError('Failed to load materials')
    } finally {
      setLoading(false)
      isLoadingRef.current = false
    }
  }

  const handleBackToCategories = () => router.push('/materials')

  const handlePageChange = (page) => {
    if (page > 0 && page <= pagination.totalPages) {
      setPagination((prev) => ({ ...prev, currentPage: page }))
    }
  }

  const tabs = [
    { id: 'free', label: 'Free' },
    { id: 'premium', label: 'Premium' }
  ]

  return (
    <DetailPage>
      <DetailContainer className='space-y-5 pb-16 pt-2 md:space-y-6 md:pt-4'>
        <div className='flex flex-wrap items-center justify-between gap-3'>
          <BackLink onClick={handleBackToCategories}>
            Back to Categories
          </BackLink>
          <DetailChip tone='brand'>Study Materials</DetailChip>
        </div>

        <DetailSection
          eyebrow='Browse collection'
          title={selectedCategoryName || 'Loading...'}
          action={
            <DetailChip tone='neutral'>
              {activeTab === 'premium' ? 'Premium' : 'Free'}
            </DetailChip>
          }
        >
          <div className='flex flex-col items-center gap-4'>
            <div className='relative w-full max-w-md'>
              <input
                type='text'
                placeholder='Search material...'
                className='w-full rounded-xl border border-line bg-card px-4 py-2.5 pl-10 text-sm text-ink placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-brand'
                onChange={(e) => setSearchTerm(e.target.value)}
                value={searchTerm}
              />
              <Search
                className='absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground'
                aria-hidden
              />
            </div>

            <div className='inline-flex rounded-xl border border-line bg-sand p-1'>
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  type='button'
                  onClick={() => setActiveTab(tab.id)}
                  className={`rounded-xl px-6 py-2 text-sm font-semibold transition-all ${
                    activeTab === tab.id
                      ? 'border border-line bg-card text-brand shadow-card'
                      : 'border border-transparent text-muted-foreground hover:text-ink'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className='mt-5'>
            <MaterialsGrid materials={materials} loading={loading} />
          </div>

          {error ? (
            <div className='mt-5 rounded-xl border border-line bg-card p-4 text-center text-sm font-medium text-ink'>
              {error}
            </div>
          ) : null}

          {selectedCategory ? (
            <div className='mt-5 flex justify-center'>
              <Pagination
                pagination={pagination}
                onPageChange={handlePageChange}
              />
            </div>
          ) : null}
        </DetailSection>
      </DetailContainer>
    </DetailPage>
  )
}

export default MaterialsCategoryContent
