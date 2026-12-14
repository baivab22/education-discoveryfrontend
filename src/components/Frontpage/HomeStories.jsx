import Link from 'next/link'
import Image from 'next/image'
import { ArrowUpRight, BookOpen, Clock } from 'lucide-react'
import SectionHeading from '@/ui/molecules/SectionHeading'
import { formatDate } from '@/utils/date.util'

const HomeStories = async () => {
  let blogs = []

  try {
    const response = await fetch(`${process.env.baseUrl}/blogs?page=1`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
      next: { revalidate: 1800 }
    })
    if (response.ok) {
      const data = await response.json()
      blogs = (data.items || []).slice(0, 4)
    }
  } catch (error) {
    console.error('HomeStories fetch error:', error)
  }

  if (blogs.length === 0) return null

  const [featured, ...rest] = blogs

  return (
    <div>
      <SectionHeading
        eyebrow='The journal'
        title='Guides, news, and student stories.'
        description='Practical advice on admissions, exams, and choosing a path — written for students in Nepal.'
        href='/blogs'
        linkLabel='Read the journal'
      />

      <div className='grid gap-4 lg:grid-cols-2'>
        <Link
          href={`/blogs/${featured.slug}`}
          className='group relative flex min-h-[300px] flex-col justify-end overflow-hidden rounded-[1.5rem] border border-line bg-sand p-6 shadow-card transition-all duration-300 hover:shadow-lift focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand lg:min-h-[440px]'
        >
          <Image
            src={
              featured.featuredImage ||
              featured.featured_image ||
              featured.images ||
              '/images/cover-placeholder.svg'
            }
            alt={featured.title || 'Journal story'}
            fill
            sizes='(max-width: 1024px) 100vw, 50vw'
            className='object-cover transition-transform duration-700 ease-soft group-hover:scale-[1.04]'
          />
          <div className='absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/25 to-transparent' />

          <span className='absolute left-5 top-5 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/25 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur'>
            <BookOpen className='h-3.5 w-3.5' aria-hidden />
            Editor&apos;s pick
          </span>

          <div className='relative'>
            <div className='flex items-center gap-3 text-[12px] font-medium text-white/70'>
              <span>{formatDate(featured.createdAt || featured.created_at)}</span>
              <span className='h-1 w-1 rounded-full bg-white/40' />
              <span className='inline-flex items-center gap-1'>
                <Clock className='h-3 w-3' aria-hidden />5 min read
              </span>
            </div>
            <h3 className='mt-2.5 max-w-[30ch] font-display text-[clamp(1.4rem,2.4vw,2rem)] font-semibold leading-[1.15] tracking-[-0.02em] text-white'>
              {featured.title}
            </h3>
            <div className='mt-4 flex items-center gap-2 text-[13px] font-semibold text-marigold'>
              Read the story
              <ArrowUpRight
                className='h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5'
                aria-hidden
              />
            </div>
          </div>
        </Link>

        <div className='grid gap-3'>
          {rest.map((blog) => (
            <Link
              key={blog.id || blog.slug}
              href={`/blogs/${blog.slug}`}
              className='group flex items-center gap-4 rounded-2xl border border-line bg-card p-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand/25 hover:shadow-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand'
            >
              <span className='relative block h-20 w-24 shrink-0 overflow-hidden rounded-xl bg-sand'>
                <Image
                  src={
                    blog.featuredImage ||
                    blog.featured_image ||
                    blog.images ||
                    '/images/cover-placeholder.svg'
                  }
                  alt=''
                  fill
                  sizes='96px'
                  className='object-cover transition-transform duration-500 group-hover:scale-105'
                />
              </span>
              <span className='min-w-0 flex-1'>
                <span className='text-[11px] font-semibold uppercase tracking-[0.1em] text-muted-foreground'>
                  {formatDate(blog.createdAt || blog.created_at)}
                </span>
                <span className='mt-1 block line-clamp-2 font-display text-[16px] font-semibold leading-snug text-ink transition-colors group-hover:text-brand'>
                  {blog.title}
                </span>
                <span className='mt-1 block line-clamp-1 text-[12.5px] text-muted-foreground'>
                  {blog.description}
                </span>
              </span>
              <ArrowUpRight
                className='h-4 w-4 shrink-0 text-muted-foreground transition-colors group-hover:text-brand'
                aria-hidden
              />
            </Link>
          ))}

          <Link
            href='/blogs'
            className='flex items-center justify-between gap-4 rounded-2xl border border-dashed border-line px-4 py-3.5 text-[13px] font-semibold text-ink transition-colors hover:border-brand/35 hover:text-brand'
          >
            Browse all articles
            <ArrowUpRight className='h-4 w-4' aria-hidden />
          </Link>
        </div>
      </div>
    </div>
  )
}

export default HomeStories
