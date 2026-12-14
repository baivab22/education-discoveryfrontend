'use client'

import React from 'react'
import BlogCard from '@/ui/molecules/cards/BlogCard'
import Pagination from '@/ui/molecules/common/Pagination'
import FeaturedBlogsShimmer from './FeaturedBlogShimmer'
import Link from 'next/link'
import { Newspaper } from 'lucide-react'
import EmptyState from '@/ui/shadcn/EmptyState'
import { formatDate } from '@/utils/date.util'

const FeaturedBlogs = ({ blogs, loading, pagination, onPageChange, searchQuery }) => {
  const truncateString = (str, maxLength) => {
    if (str?.length > maxLength) {
      return str.slice(0, maxLength) + '...'
    }
    return str || ''
  }

  // Split blogs into featured and regular
  const featuredBlogs = blogs?.filter(blog => blog.is_featured) || []
  const regularBlogs = blogs?.filter(blog => !blog.is_featured) || []

  // Helper to render a grid of blogs
  const renderBlogGrid = (title, blogList) => (
    <div className='mb-12 last:mb-0'>
      <div className='mb-6 flex items-baseline gap-3 border-b border-line pb-3'>
        <h2 className='font-serif text-[26px] leading-none tracking-[-0.02em] text-ink'>
          {title}
        </h2>
        <span className='text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground'>
          {blogList.length}
        </span>
      </div>
      <div className='grid w-full grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3'>
        {blogList.map((blog, index) => (
          <Link href={`/blogs/${blog.slug}`} key={index} className='h-full'>
            <div className='h-full'>
              <BlogCard
                date={blog.createdAt ? formatDate(blog.createdAt) : ''}
                description={truncateString(blog.description, 100)}
                image={blog.featured_image || 'https://placehold.co/600x400'}
                title={truncateString(blog.title, 60)}
                slug={blog.slug}
              />
            </div>
          </Link>
        ))}
      </div>
    </div>
  )

  return (
    <div className='mb-8'>
      {loading ? (
        <FeaturedBlogsShimmer />
      ) : blogs && blogs.length > 0 ? (
        <>
          {featuredBlogs.length > 0 && renderBlogGrid('Featured', featuredBlogs)}

          {regularBlogs.length > 0 &&
            renderBlogGrid(searchQuery ? 'All articles' : 'Latest articles', regularBlogs)}
        </>
      ) : (
        <EmptyState
          icon={Newspaper}
          title='No articles found'
          description="We couldn't find any articles matching your criteria. Please check back later or try a different category."
          className='mb-12'
        />
      )}

      {pagination && pagination.totalPages > 1 && (
        <div className='mt-14 flex justify-center border-t border-line pt-8'>
          <Pagination
            currentPage={pagination.currentPage}
            totalPages={pagination.totalPages}
            onPageChange={onPageChange}
          />
        </div>
      )}
    </div>
  )
}

export default FeaturedBlogs
