'use client'
import { useEffect, useState } from 'react'
import { getVacancy } from '../../actions'
import VacancyContent from './VacancyContent'
import { DetailContainer, DetailPage } from '@/ui/organisms/detail'

const ShowVacancyContent = ({ initialData, slug }) => {
  const [data, setData] = useState(initialData)
  const [loading, setLoading] = useState(!initialData)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (initialData) return

    const fetchdataDetails = async () => {
      try {
        setLoading(true)
        const vacancyData = await getVacancy(slug)
        setData(vacancyData.item)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchdataDetails()
  }, [slug, initialData])

  if (loading) {
    return (
      <DetailPage>
        <div className='flex min-h-[60vh] items-center justify-center'>
          <div className='h-10 w-10 animate-spin rounded-full border-2 border-line border-t-brand' />
        </div>
      </DetailPage>
    )
  }

  if (error) {
    return (
      <DetailPage>
        <DetailContainer className='py-10'>
          <div className='rounded-2xl border border-line bg-card p-6'>
            <p className='font-display text-base font-semibold text-ink'>
              Error loading vacancy
            </p>
            <p className='mt-1 text-sm text-muted-foreground'>{error}</p>
          </div>
        </DetailContainer>
      </DetailPage>
    )
  }

  if (!data) {
    return (
      <DetailPage>
        <DetailContainer className='flex min-h-[60vh] items-center py-10'>
          <div className='mx-auto text-center'>
            <h1 className='font-display text-2xl font-semibold text-ink'>
              Vacancy Not Found
            </h1>
            <p className='mt-2 text-sm text-muted-foreground'>
              The vacancy you are looking for does not exist or has been
              removed.
            </p>
          </div>
        </DetailContainer>
      </DetailPage>
    )
  }

  return <VacancyContent vacancy={data} />
}
export default ShowVacancyContent
