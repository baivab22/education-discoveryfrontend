'use client'
import services from '@/app/apiService'
import { useEffect, useState } from 'react'
import { notFound } from 'next/navigation'
import { Download, FileText } from 'lucide-react'
import Loading from '../../../ui/molecules/Loading'
import Description from './components/Description'
import Hero from './components/Hero'
import SmallCardList from './components/SmallCardList'
import ShareSection from '@/ui/organisms/common/ShareSection'
import { DetailContainer, DetailPage } from '@/ui/organisms/detail'

const NewsContent = ({ initialNews, initialSimilarNews, slug }) => {
  const [news, setNews] = useState(initialNews)
  const [similarNews, setSimilarNews] = useState(initialSimilarNews || [])
  const [loading, setLoading] = useState(!initialNews)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchAdditionalData = async () => {
      try {
        const [newsData] = await Promise.all([
          !initialNews ? services.news.getBySlug(slug) : Promise.resolve(null)
        ])

        if (newsData) {
          const newsItem = newsData.news || newsData.item || null
          setNews(newsItem)
          setSimilarNews(newsData.similarNews || newsData.related || [])
        } else if (!initialSimilarNews && initialNews) {
          const fullData = await services.news.getBySlug(slug)
          setSimilarNews(fullData.similarNews || fullData.related || [])
        }
      } catch (err) {
        if (err.message?.includes('404')) {
          setError('notfound')
        } else {
          console.error('Fetch error:', err)
          setError(true)
        }
      } finally {
        setLoading(false)
      }
    }

    fetchAdditionalData()
  }, [slug, initialNews, initialSimilarNews])

  if (!loading && (error === 'notfound' || !news)) {
    notFound()
  }

  if (error && error !== 'notfound') {
    return (
      <DetailPage>
        <DetailContainer className='pb-16 pt-6'>
          <p className='text-sm text-muted-foreground'>
            Error loading news details.
          </p>
        </DetailContainer>
      </DetailPage>
    )
  }

  return (
    <DetailPage>
      {loading ? (
        <Loading />
      ) : (
        <>
          <Hero news={news} />

          <DetailContainer className='pb-16 pt-2 md:pt-4'>
            <div className='space-y-5 md:space-y-6'>
              <Description news={news} />

              {news?.pdf_file ? (
                <div className='rounded-2xl border border-line bg-sand p-5 sm:p-6'>
                  <div className='flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
                    <div className='flex items-center gap-4'>
                      <div className='grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-line bg-card text-brand shadow-card'>
                        <FileText className='h-6 w-6' aria-hidden />
                      </div>
                      <div>
                        <h3 className='font-display text-base font-semibold text-ink'>
                          Attached Document
                        </h3>
                        <p className='text-sm text-muted-foreground'>
                          Official PDF document available
                        </p>
                      </div>
                    </div>
                    <a
                      href={news.pdf_file}
                      target='_blank'
                      rel='noopener noreferrer'
                      className='btn btn-outline min-h-11 w-full sm:w-auto'
                    >
                      <Download className='h-4 w-4' aria-hidden />
                      View Document
                    </a>
                  </div>
                </div>
              ) : null}
            </div>
          </DetailContainer>

          <SmallCardList news={similarNews} />

          <ShareSection title={news?.title} type='news' />
        </>
      )}
    </DetailPage>
  )
}

export default NewsContent
