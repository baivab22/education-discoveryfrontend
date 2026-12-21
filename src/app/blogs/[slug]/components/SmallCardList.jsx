import Link from 'next/link'
import RelatedCard from './RelatedCard'
import { formatDate } from '@/utils/date.util'
import { RelatedBand } from '@/ui/organisms/detail'

const SmallCardList = ({ blogs = [] }) => {
  if (!blogs.length) return null

  const truncateString = (str, maxLength) => {
    if (!str) return ''
    if (str.length > maxLength) {
      return `${str.slice(0, maxLength)}...`
    }
    return str
  }

  return (
    <RelatedBand
      eyebrow='Keep exploring'
      title='Related Blogs'
      description='More guides, stories and updates from the CollegePaila team.'
    >
      <div className='grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'>
        {blogs.map((blog) => (
          <Link href={`/blogs/${blog.slug}`} key={blog.id} className='group'>
            <RelatedCard
              image={blog.featured_image || blog.featuredImage}
              date={blog.createdAt ? formatDate(blog.createdAt) : ''}
              description={truncateString(blog.description, 100)}
              title={truncateString(blog.title, 60)}
            />
          </Link>
        ))}
      </div>
    </RelatedBand>
  )
}
export default SmallCardList
