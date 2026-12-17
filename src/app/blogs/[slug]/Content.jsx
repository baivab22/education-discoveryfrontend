'use client'
import services from '@/app/apiService'
import { useEffect, useState } from 'react'
import { Download, FileText } from 'lucide-react'
import Loading from '../../../ui/molecules/Loading'
import BannerLayout from '../../../components/Frontpage/BannerLayout'
import SideBanner from '../../../components/Frontpage/SideBanner'
import Description from './components/Description'
import Hero from './components/Hero'
import SmallCardList from './components/SmallCardList'
import ShareSection from '@/ui/organisms/common/ShareSection'
import {
  DetailColumns,
  DetailContainer,
  DetailPage,
  DetailSideCard
} from '@/ui/organisms/detail'

const BlogContent = ({ initialBlog, slug }) => {
  const [blog, setBlog] = useState(initialBlog)
  const [relatedBlogs, setRelatedBlogs] = useState([])
  const [banners, setBanners] = useState([])
  const [loading, setLoading] = useState(!initialBlog)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchAdditionalData = async () => {
      try {
        const [newsData, bannerData] = await Promise.all([
          !initialBlog ? services.blogs.getBySlug(slug) : Promise.resolve(null),
          services.banner
            .getAll({ type: 'FRONT_PAGE' })
            .catch(() => ({ items: [] }))
        ])

        if (newsData) {
          setBlog(newsData.blog || null)
          setRelatedBlogs(newsData.similarBlogs || [])
        } else if (initialBlog) {
          // If we have initialBlog, we still need similar blogs
          const fullData = await services.blogs.getBySlug(slug)
          setRelatedBlogs(fullData.similarBlogs || [])
        }

        setBanners(bannerData.items || [])
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchAdditionalData()
  }, [slug, initialBlog])

  if (error) {
    return (
      <DetailPage>
        <DetailContainer className='pb-16 pt-6'>
          <p className='text-sm text-muted-foreground'>Error: {error}</p>
        </DetailContainer>
      </DetailPage>
    )
  }

  const sideBanners =
    banners.length > 0 ? <SideBanner banners={banners} /> : null

  return (
    <DetailPage>
      {loading ? (
        <Loading />
      ) : (
        <>
          <Hero blog={blog} />
          <BannerLayout banners={banners} />

          <DetailContainer className='pb-16 pt-2 md:pt-4'>
            <DetailColumns
              aside={
                sideBanners ? (
                  <DetailSideCard title='Sponsored' eyebrow='Partners'>
                    {sideBanners}
                  </DetailSideCard>
                ) : null
              }
            >
              <Description blog={blog} />

              {blog?.pdf_file ? (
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
                      href={blog.pdf_file}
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

              {sideBanners ? (
                <div className='xl:hidden'>{sideBanners}</div>
              ) : null}
            </DetailColumns>
          </DetailContainer>

          <SmallCardList blogs={relatedBlogs} />

          <ShareSection title={blog?.title} type='blog' />
        </>
      )}
    </DetailPage>
  )
}

export default BlogContent
