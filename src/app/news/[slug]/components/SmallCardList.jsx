import Link from 'next/link'
import RelatedCard from './RelatedCard'
import { formatDate } from '@/utils/date.util'
import { stripHtml } from '@/lib/string.utils'
import { RelatedBand } from '@/ui/organisms/detail'

const SmallCardList = ({ news = [] }) => {
  if (!news.length) return null

  const truncateString = (str, maxLength) => {
    if (!str) return ''
    const cleaned = stripHtml(str)
    if (cleaned.length > maxLength) {
      return `${cleaned.slice(0, maxLength)}...`
    }
    return cleaned
  }

  return (
    <RelatedBand
      eyebrow='Keep exploring'
      title='Related News'
      description='More notices and announcements for students and colleges.'
    >
      <div className='grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'>
        {news.map((item) => {
          const date = item.createdAt || item.published_at
          return (
            <Link href={`/news/${item.slug}`} key={item.id} className='group'>
              <RelatedCard
                image={
                  item.image ||
                  item.featured_image ||
                  item.featuredImage ||
                  '/images/cover-placeholder.svg'
                }
                date={date ? formatDate(date) : ''}
                description={truncateString(item.description, 100)}
                title={truncateString(item.title, 60)}
              />
            </Link>
          )
        })}
      </div>
    </RelatedBand>
  )
}
export default SmallCardList
