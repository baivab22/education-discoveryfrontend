import { CalendarDays, UserRound } from 'lucide-react'
import { formatDate } from '@/utils/date.util'
import { DetailChip, DetailHero } from '@/ui/organisms/detail'

const Hero = ({ news }) => {
  const author = news?.newsAuthor || news?.author
  const authorName = author
    ? [author.firstName, author.middleName, author.lastName]
        .filter(Boolean)
        .join(' ')
    : ''
  const published =
    news?.createdAt || news?.published_at
      ? formatDate(news.createdAt || news.published_at)
      : ''

  return (
    <DetailHero
      backHref='/news'
      backLabel='Back to News'
      eyebrow='News'
      image={news?.featured_image || news?.image || news?.featuredImage}
      imageAlt={`${news?.title || 'News'} cover`}
      name={news?.title || 'News'}
      badges={
        <>
          {published ? (
            <DetailChip tone='neutral'>
              <CalendarDays className='h-3.5 w-3.5' aria-hidden />
              {published}
            </DetailChip>
          ) : null}
          {authorName ? (
            <DetailChip tone='brand'>
              <UserRound className='h-3.5 w-3.5' aria-hidden />
              {authorName}
            </DetailChip>
          ) : null}
        </>
      }
    />
  )
}

export default Hero
