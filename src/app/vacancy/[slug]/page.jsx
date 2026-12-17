'use client'
import { useState, useEffect } from 'react'
import { getNewsBySlug } from '@/app/(dashboard)/dashboard/news/action'
import Navbar from '@/components/Frontpage/Navbar'
import Footer from '@/components/Frontpage/Footer'
import Header from '@/components/Frontpage/Header'
import Hero from '@/app/blogs/[slug]/components/Hero'
import Description from '@/app/blogs/[slug]/components/Description'
import Cardlist from '@/app/blogs/[slug]/components/Cardlist'
import Loading from '@/ui/molecules/Loading'
import SmallCardList from '@/app/blogs/[slug]/components/SmallCardList'
import { DetailContainer, DetailPage } from '@/ui/organisms/detail'

const NewsDetailsPage = ({ params }) => {
  const [news, setNews] = useState(null)
  const [relatedNews, setRelatedNews] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchNewsDetails = async () => {
      try {
        const resolvedParams = await params
        const slug = resolvedParams.slug

        const newsData = await getNewsBySlug(slug)

        setNews(newsData.blog || null)
        setRelatedNews(newsData.similarBlogs || [])
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchNewsDetails()
  }, [params])

  if (error) {
    return (
      <DetailPage>
        <Header />
        <Navbar />
        <DetailContainer className='pb-16 pt-6'>
          <p className='text-sm text-muted-foreground'>Error: {error}</p>
        </DetailContainer>
        <Footer />
      </DetailPage>
    )
  }

  return (
    <DetailPage>
      <Header />
      <Navbar />
      {loading ? (
        <div className='flex min-h-[60vh] items-center justify-center'>
          <Loading />
        </div>
      ) : (
        <>
          <Hero blog={news} />
          <DetailContainer className='pb-6 pt-2 md:pt-4'>
            <Description blog={news} />
          </DetailContainer>
          <div className='max-[868px]:hidden'>
            <Cardlist news={relatedNews} />
          </div>
          <div className='hidden max-[868px]:block'>
            <SmallCardList blogs={relatedNews} />
          </div>
        </>
      )}
      <Footer />
    </DetailPage>
  )
}

export default NewsDetailsPage
