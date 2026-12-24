import services from '@/app/apiService'
import NewsContent from './Content'
import { stripHtml } from '@/lib/string.utils'
import { serializeStructuredData } from '@/lib/structuredData'

export async function generateMetadata({ params }) {
  const { slug } = await params
  try {
    const data = await services.news.getBySlug(slug)
    const news = data.news || data.item

    if (!news) return { title: 'News' }

    const title = news.title
    const description = (
      stripHtml(news.description || news.content || '').trim() ||
      `${title}: education news and announcements for students in Nepal. Read the update and check any dates or actions provided.`
    ).substring(0, 160)
    const ogImage = news.featured_image

    return {
      title: `${title}`,
      description: description,
      alternates: { canonical: `/news/${slug}` },
      openGraph: {
        title: title,
        description: description,
        url: `https://www.collegepaila.com/news/${slug}`,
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
    return { title: 'News' }
  }
}

export default async function NewsPage({ params }) {
  const { slug } = await params
  let news = null
  let similarNews = []
  try {
    const data = await services.news.getBySlug(slug)
    news = data.news || data.item
    similarNews = data.similarNews || data.related || []
  } catch (error) {
    console.error('Error fetching news:', error)
  }

  const structuredData = news
    ? {
        '@context': 'https://schema.org',
        '@type': 'NewsArticle',
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': `https://www.collegepaila.com/news/${slug}`
        },
        headline: news.title,
        description: stripHtml(news.description || '').trim() || undefined,
        image: news.featured_image ? [news.featured_image] : undefined,
        datePublished: news.createdAt || undefined,
        dateModified: news.updatedAt || news.createdAt || undefined,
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
      <NewsContent
        initialNews={news}
        initialSimilarNews={similarNews}
        slug={slug}
      />
    </>
  )
}
