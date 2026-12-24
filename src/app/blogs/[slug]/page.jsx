import services from '@/app/apiService'
import BlogContent from './Content'
import { stripHtml } from '@/lib/string.utils'
import { serializeStructuredData } from '@/lib/structuredData'

export async function generateMetadata({ params }) {
  const { slug } = await params
  try {
    const data = await services.blogs.getBySlug(slug)
    const blog = data.blog

    if (!blog) return { title: 'Blog' }

    const title = blog.title
    const description = (
      stripHtml(blog.description || blog.content || '').trim() ||
      `Read this article about education, courses, careers or student life in Nepal: ${title}.`
    ).substring(0, 160)
    const ogImage = blog.featured_image

    return {
      title: `${title}`,
      description: description,
      alternates: { canonical: `/blogs/${slug}` },
      openGraph: {
        title: title,
        description: description,
        url: `https://www.collegepaila.com/blogs/${slug}`,
        images: ogImage ? [{ url: ogImage }] : [],
        type: 'article',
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
    return { title: 'Blog' }
  }
}

export default async function BlogPage({ params }) {
  const { slug } = await params
  let blog = null
  try {
    const data = await services.blogs.getBySlug(slug)
    blog = data.blog
  } catch (error) {
    console.error('Error fetching blog:', error)
  }

  const structuredData = blog
    ? {
        '@context': 'https://schema.org',
        '@type': 'Article',
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': `https://www.collegepaila.com/blogs/${slug}`
        },
        headline: blog.title,
        description:
          stripHtml(blog.description || blog.content || '').trim() ||
          undefined,
        image: blog.featured_image ? [blog.featured_image] : undefined,
        datePublished: blog.createdAt || undefined,
        dateModified: blog.updatedAt || blog.createdAt || undefined,
        author: { '@type': 'Organization', name: 'CollegePaila' },
        publisher: { '@id': 'https://www.collegepaila.com/#organization' }
      }
    : null

  return (
    <>
      {structuredData ? (
        <script
          type='application/ld+json'
          dangerouslySetInnerHTML={{
            __html: serializeStructuredData(structuredData)
          }}
        />
      ) : null}
      <BlogContent initialBlog={blog} slug={slug} />
    </>
  )
}
