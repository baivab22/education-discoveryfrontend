import { getVideoBySlug } from '../../(dashboard)/dashboard/videos/action'
import Link from 'next/link'
import { CalendarDays } from 'lucide-react'
import { formatDate } from '@/utils/date.util'
import { stripHtml } from '@/lib/string.utils'
import HTMLRenderer from '@/ui/HTMLRenderer'
import {
  BackLink,
  DetailChip,
  DetailContainer,
  DetailHero,
  DetailPage,
  DetailSection
} from '@/ui/organisms/detail'

const getVideoThumbnail = (link) => {
  if (!link) return null
  const id =
    link.split('v=')[1]?.split('&')[0] || link.split('/').filter(Boolean).pop()
  return id ? `https://img.youtube.com/vi/${id}/maxresdefault.jpg` : null
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  try {
    const video = await getVideoBySlug(slug)
    if (!video) return { title: 'Video' }

    const title = video.title
    const description = (
      video.meta_description?.trim() ||
      stripHtml(video.description || '').trim() ||
      `Watch ${title} on CollegePaila for education news, guidance and student resources.`
    ).substring(0, 160)

    // Extract video ID for thumbnail if possible, or use a default
    const ogImage = getVideoThumbnail(video.yt_video_link)

    return {
      title: `${title}`,
      description: description,
      alternates: { canonical: `/watch/${slug}` },
      openGraph: {
        title: title,
        description: description,
        url: `https://www.collegepaila.com/watch/${slug}`,
        images: ogImage ? [{ url: ogImage }] : [],
        type: 'video.other',
        siteName: 'CollegePaila'
      },
      twitter: {
        card: 'summary_large_image',
        title: title,
        description: description,
        images: ogImage ? [ogImage] : []
      }
    }
  } catch (error) {
    return { title: 'Video' }
  }
}

export default async function VideoDetailPage({ params }) {
  const { slug } = await params
  let video = null
  try {
    video = await getVideoBySlug(slug)
  } catch (error) {
    console.error('Error fetching video:', error)
  }

  if (!video) {
    return (
      <DetailPage>
        <DetailContainer className='pb-16 pt-6'>
          <BackLink href='/watch'>Back to Videos</BackLink>
          <div className='mt-5 border border-line bg-card p-7 text-center'>
            <h1 className='font-display text-xl font-semibold tracking-[-0.025em] text-ink sm:text-2xl'>
              Video Not Found
            </h1>
            <Link href='/watch' className='btn btn-outline mt-5'>
              Return to Watch Page
            </Link>
          </div>
        </DetailContainer>
      </DetailPage>
    )
  }

  const published = video.createdAt ? formatDate(video.createdAt) : ''

  return (
    <DetailPage>
      <DetailHero
        backHref='/watch'
        backLabel='Back to Videos'
        eyebrow='Watch'
        image={getVideoThumbnail(video.yt_video_link)}
        imageAlt={`${video.title || 'Video'} thumbnail`}
        name={video.title || 'Video'}
        badges={
          published ? (
            <DetailChip tone='neutral'>
              <CalendarDays className='h-3.5 w-3.5' aria-hidden />
              Published {published}
            </DetailChip>
          ) : null
        }
      />

      <DetailContainer className='pb-16 pt-2 md:pt-4'>
        <div className='space-y-5 md:space-y-6'>
          <div className='aspect-video w-full overflow-hidden rounded-2xl border border-line bg-ink shadow-card'>
            <iframe
              width='100%'
              height='100%'
              src={video.yt_video_link
                ?.replace('watch?v=', 'embed/')
                .replace('youtu.be/', 'youtube.com/embed/')}
              title={video.title}
              frameBorder='0'
              allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share'
              allowFullScreen
              className='h-full w-full'
            />
          </div>

          {video.description ? (
            <DetailSection eyebrow='Video notes' title='About this video'>
              <HTMLRenderer
                html={video.description}
                className='whitespace-pre-wrap'
              />
            </DetailSection>
          ) : null}
        </div>
      </DetailContainer>
    </DetailPage>
  )
}
