import { CalendarDays, UserRound } from 'lucide-react'
import { formatDate } from '@/utils/date.util'
import { DetailChip, DetailHero } from '@/ui/organisms/detail'

const Hero = ({ blog }) => {
  const author = blog?.newsAuthor || blog?.author
  const authorName = author
    ? [author.firstName, author.middleName, author.lastName]
        .filter(Boolean)
        .join(' ')
    : ''
  const published = blog?.createdAt ? formatDate(blog.createdAt) : ''

  return (
    <DetailHero
      backHref='/blogs'
      backLabel='Back to Blogs'
      eyebrow='Blog'
      image={blog?.featured_image || blog?.featuredImage}
      imageAlt={`${blog?.title || 'Blog'} cover`}
      name={blog?.title || 'Blog'}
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
