import Link from 'next/link'
import Image from 'next/image'
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Clock3,
  MapPin,
  Newspaper,
  PenLine
} from 'lucide-react'
import SectionHeading from '@/ui/molecules/SectionHeading'
import { getBlogs, getNews } from '@/app/action'
import { getUnexpiredEvents } from '@/app/events/action'

const shortDate = (value) => {
  if (!value) return null
  const date = new Date(value)
  if (Number.isNaN(date.getTime()) || date.getFullYear() < 2000) return null
  return {
    day: date.getDate(),
    month: date
      .toLocaleString('en-US', { month: 'short' })
      .toUpperCase(),
    label: date.toLocaleDateString('en-US', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    })
  }
}

const readEventMeta = (event) => {
  let host = {}
  try {
    host =
      typeof event?.event_host === 'string'
        ? JSON.parse(event.event_host)
        : event?.event_host || {}
  } catch (error) {
    host = {}
  }

  return {
    date: shortDate(host?.start_date || host?.end_date),
    time: host?.time || '',
    location: host?.location || host?.host || 'Venue to be announced'
  }
}

const resolveImage = (image) => {
  if (!image) return null
  if (image.startsWith('http')) return encodeURI(image)
  const clean = String(image).replace(/^\/+/, '')
  const uploadsBase = (process.env.mediaUrl || '').replace(/\/+$/, '') // https://api.../uploads
  if (clean.startsWith('uploads/')) {
    return `${uploadsBase.replace(/\/uploads$/, '')}/${clean}`
  }
  return `${uploadsBase}/${clean}`
}

const InsightsGrid = async () => {
  const [newsResult, blogResult, eventResult] = await Promise.allSettled([
    getNews(1, '', ''),
    getBlogs(1),
    getUnexpiredEvents()
  ])

  const news =
    (newsResult.status === 'fulfilled' && newsResult.value?.items) || []
  const blogs =
    (blogResult.status === 'fulfilled' && blogResult.value?.items) || []
  const events =
    (eventResult.status === 'fulfilled' && eventResult.value?.items) || []

  const featuredNews = news[0]
  const sideNews = news.slice(1, 3)
  const upcoming = events.slice(0, 4)
  const journal = blogs.slice(0, 3)

  return (
    <div>
      <SectionHeading
        eyebrow='The education desk'
        title='News, dates and advice — without the noise.'
        description='Admission notices, entrance dates and honest guidance, gathered in one place and kept current.'
        href='/news'
        linkLabel='All updates'
      />

      <div className='grid gap-5 lg:grid-cols-12'>
        {/* Featured story */}
        <div className='lg:col-span-7'>
          {featuredNews ? (
            <Link
              href={`/news/${encodeURIComponent(featuredNews.slug || '')}`}
              className='group grid h-full overflow-hidden rounded-[1.5rem] border border-line bg-card shadow-card transition-all duration-300 hover:shadow-lift focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand sm:grid-cols-[0.95fr_1.05fr]'
            >
              <div className='relative min-h-[210px] overflow-hidden bg-sand sm:min-h-[300px]'>
                {resolveImage(featuredNews.featured_image) ? (
                  <Image
                    src={resolveImage(featuredNews.featured_image)}
                    alt={featuredNews.title || 'Education news'}
                    fill
                    sizes='(max-width: 640px) 100vw, 36vw'
                    className='object-cover transition-transform duration-700 ease-soft group-hover:scale-[1.04]'
                  />
                ) : (
                  <div className='flex h-full w-full items-center justify-center bg-brand/5 text-brand/40'>
                    <Newspaper className='h-10 w-10' aria-hidden />
                  </div>
                )}
                <span className='absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-ink/70 px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-[0.12em] text-paper backdrop-blur'>
                  <Newspaper className='h-3 w-3' aria-hidden />
                  Top story
                </span>
              </div>

              <div className='flex flex-col justify-between p-5 sm:p-6'>
                <div>
                  <p className='text-[11px] font-bold uppercase tracking-[0.12em] text-brand'>
                    {featuredNews.newsCategory?.title || 'Admissions'}
                  </p>
                  <h3 className='mt-2 font-display text-[clamp(1.3rem,2vw,1.7rem)] font-semibold leading-[1.15] tracking-[-0.02em] text-ink transition-colors group-hover:text-brand'>
                    {featuredNews.title}
                  </h3>
                  <p className='mt-3 line-clamp-3 text-[13.5px] leading-6 text-muted-foreground'>
                    {featuredNews.description ||
                      featuredNews.meta_description ||
                      'Read the full update and what it means for your application.'}
                  </p>
                </div>

                <div className='mt-5 flex items-center justify-between gap-3 border-t border-line pt-4'>
                  <span className='text-[12px] font-medium text-muted-foreground'>
                    {featuredNews.createdAt
                      ? new Date(featuredNews.createdAt).toLocaleDateString(
                          'en-US',
                          { day: 'numeric', month: 'short', year: 'numeric' }
                        )
                      : 'CollegePaila desk'}
                  </span>
                  <span className='inline-flex h-9 w-9 items-center justify-center rounded-full border border-line text-brand transition-all group-hover:border-brand group-hover:bg-brand group-hover:text-primary-foreground'>
                    <ArrowUpRight className='h-4 w-4' aria-hidden />
                  </span>
                </div>
              </div>
            </Link>
          ) : (
            <div className='flex h-full flex-col justify-between overflow-hidden rounded-[1.5rem] border border-brand/20 bg-brand/5 p-7'>
              <div>
                <span className='inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-brand/10 text-brand'>
                  <Newspaper className='h-5 w-5' aria-hidden />
                </span>
                <h3 className='mt-5 font-display text-2xl font-semibold text-ink'>
                  Compare before you commit.
                </h3>
                <p className='mt-2 max-w-sm text-[14px] leading-6 text-muted-foreground'>
                  Put colleges side by side — programs, fees, locations and
                  facilities — and make the shortlist with confidence.
                </p>
              </div>
              <Link href='/colleges/compare' className='btn btn-primary mt-6 self-start'>
                Open compare tool
                <ArrowRight className='h-4 w-4' aria-hidden />
              </Link>
            </div>
          )}
        </div>

        {/* Deadlines */}
        <div className='lg:col-span-5'>
          <div className='flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-line bg-card shadow-card'>
            <div className='flex items-center justify-between gap-3 border-b border-line px-5 py-4'>
              <div className='flex items-center gap-2.5'>
                <span className='inline-flex h-10 w-10 items-center justify-center rounded-xl bg-marigold/20 text-ochre'>
                  <CalendarDays className='h-5 w-5' aria-hidden />
                </span>
                <div>
                  <p className='text-[10.5px] font-bold uppercase tracking-[0.12em] text-muted-foreground'>
                    Dates to watch
                  </p>
                  <p className='font-display text-[17px] font-semibold text-ink'>
                    Upcoming deadlines
                  </p>
                </div>
              </div>
              <Link
                href='/events'
                className='text-[12px] font-semibold text-brand transition-colors hover:text-brand-dark'
              >
                View all
              </Link>
            </div>

            <ul className='flex-1 divide-y divide-line'>
              {upcoming.length > 0 ? (
                upcoming.map((event) => {
                  const meta = readEventMeta(event)
                  return (
                    <li key={event.id}>
                      <Link
                        href={`/events/${encodeURIComponent(event.slug || '')}`}
                        className='group flex items-center gap-3.5 px-5 py-3.5 transition-colors hover:bg-sand/60'
                      >
                        <span className='flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-xl border border-line bg-background'>
                          <span className='font-display text-[20px] font-bold leading-none text-ink'>
                            {meta.date?.day ?? '—'}
                          </span>
                          <span className='mt-1 text-[9.5px] font-bold uppercase tracking-[0.1em] text-muted-foreground'>
                            {meta.date?.month ?? 'TBA'}
                          </span>
                        </span>

                        <span className='min-w-0 flex-1'>
                          <span className='block line-clamp-2 text-[13.5px] font-semibold leading-snug text-ink transition-colors group-hover:text-brand'>
                            {event.title}
                          </span>
                          <span className='mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[11.5px] text-muted-foreground'>
                            {meta.time && (
                              <span className='inline-flex items-center gap-1'>
                                <Clock3 className='h-3 w-3' aria-hidden />
                                {meta.time}
                              </span>
                            )}
                            <span className='line-clamp-1 inline-flex items-center gap-1'>
                              <MapPin className='h-3 w-3 shrink-0' aria-hidden />
                              {meta.location}
                            </span>
                          </span>
                        </span>

                        <ArrowUpRight
                          className='h-4 w-4 shrink-0 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand'
                          aria-hidden
                        />
                      </Link>
                    </li>
                  )
                })
              ) : (
                <li className='px-5 py-8 text-center text-[13px] text-muted-foreground'>
                  New dates are added every week.{' '}
                  <Link href='/events' className='font-semibold text-brand'>
                    Browse the calendar
                  </Link>
                </li>
              )}
            </ul>

            <div className='border-t border-line bg-sand/50 px-5 py-3.5'>
              <Link
                href='/exams'
                className='group flex items-center justify-between gap-3 text-[12.5px] font-semibold text-ink'
              >
                Entrance exam dates and syllabus
                <ArrowRight
                  className='h-4 w-4 text-brand transition-transform group-hover:translate-x-0.5'
                  aria-hidden
                />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Secondary stories */}
      {(sideNews.length > 0 || journal.length > 0) && (
        <div className='mt-5 grid gap-5 md:grid-cols-3'>
          {sideNews.map((story) => (
            <Link
              key={`news-${story.id}`}
              href={`/news/${encodeURIComponent(story.slug || '')}`}
              className='group flex items-start gap-4 rounded-2xl border border-line bg-card p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/25 hover:shadow-card'
            >
              <span className='relative block h-16 w-20 shrink-0 overflow-hidden rounded-xl bg-sand sm:h-[72px]'>
                {resolveImage(story.featured_image) ? (
                  <Image
                    src={resolveImage(story.featured_image)}
                    alt={story.title || 'Education news'}
                    fill
                    sizes='80px'
                    className='object-cover transition-transform duration-500 group-hover:scale-105'
                  />
                ) : (
                  <span className='flex h-full w-full items-center justify-center text-brand/40'>
                    <Newspaper className='h-5 w-5' aria-hidden />
                  </span>
                )}
              </span>
              <span className='min-w-0 flex-1'>
                <span className='text-[10.5px] font-bold uppercase tracking-[0.12em] text-brand'>
                  {story.newsCategory?.title || 'Update'}
                </span>
                <span className='mt-1 block line-clamp-2 text-[13.5px] font-semibold leading-snug text-ink transition-colors group-hover:text-brand'>
                  {story.title}
                </span>
                <span className='mt-1.5 block text-[11.5px] text-muted-foreground'>
                  {story.createdAt
                    ? new Date(story.createdAt).toLocaleDateString('en-US', {
                        day: 'numeric',
                        month: 'short'
                      })
                    : 'Read more'}
                </span>
              </span>
            </Link>
          ))}

          {journal.map((post) => (
            <Link
              key={`blog-${post.id}`}
              href={`/blogs/${encodeURIComponent(post.slug || '')}`}
              className='group flex items-start gap-4 rounded-2xl border border-line bg-card p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/25 hover:shadow-card'
            >
              <span className='relative block h-16 w-20 shrink-0 overflow-hidden rounded-xl bg-sand sm:h-[72px]'>
                {resolveImage(post.featured_image) ? (
                  <Image
                    src={resolveImage(post.featured_image)}
                    alt={post.title || 'Journal article'}
                    fill
                    sizes='80px'
                    className='object-cover transition-transform duration-500 group-hover:scale-105'
                  />
                ) : (
                  <span className='flex h-full w-full items-center justify-center text-brand/40'>
                    <PenLine className='h-5 w-5' aria-hidden />
                  </span>
                )}
              </span>
              <span className='min-w-0 flex-1'>
                <span className='text-[10.5px] font-bold uppercase tracking-[0.12em] text-brand'>
                  Journal
                </span>
                <span className='mt-1 block line-clamp-2 text-[13.5px] font-semibold leading-snug text-ink transition-colors group-hover:text-brand'>
                  {post.title}
                </span>
                <span className='mt-1.5 block text-[11.5px] text-muted-foreground'>
                  {post.createdAt
                    ? new Date(post.createdAt).toLocaleDateString('en-US', {
                        day: 'numeric',
                        month: 'short'
                      })
                    : 'Read more'}
                </span>
              </span>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}

export default InsightsGrid
