import Link from 'next/link'
import Image from 'next/image'
import { ArrowUpRight, BookOpen } from 'lucide-react'
import SectionHeading from '@/ui/molecules/SectionHeading'

const DisciplineList = async () => {
  let disciplines = []

  try {
    const response = await fetch(`${process.env.baseUrl}/discipline?limit=8`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      },
      next: { revalidate: 3600 }
    })

    if (response.ok) {
      const data = await response.json()
      disciplines = data?.items || []
    }
  } catch (error) {
    console.error('Discipline Fetch Error:', error)
  }

  return (
    <div>
      <SectionHeading
        eyebrow='Fields of study'
        title='Or start with a subject you love.'
        description='Explore study areas and follow them through to related degrees, colleges, and career paths.'
        href='/disciplines'
        linkLabel='All disciplines'
      />

      {disciplines.length > 0 ? (
        <div className='overflow-hidden rounded-[1.5rem] border border-line bg-card shadow-card'>
          <div className='grid sm:grid-cols-2'>
            {disciplines.map((item, index) => (
              <Link
                key={item.id}
                href={`/disciplines/${item.slug}`}
                className={`group relative flex items-center gap-4 border-line p-4 transition-colors hover:bg-sand/60 sm:p-5 ${
                  index < disciplines.length - 1 ? 'border-b' : ''
                } ${index % 2 === 0 ? 'sm:border-r' : ''}`}
              >
                <span className='relative block h-[70px] w-[70px] shrink-0 overflow-hidden rounded-2xl bg-sand'>
                  {item.featured_image ? (
                    <Image
                      src={item.featured_image}
                      alt={item.title || 'Discipline'}
                      fill
                      sizes='70px'
                      className='object-cover transition-transform duration-500 group-hover:scale-105'
                    />
                  ) : (
                    <span className='flex h-full w-full items-center justify-center text-brand/40'>
                      <BookOpen className='h-6 w-6' aria-hidden />
                    </span>
                  )}
                </span>

                <span className='min-w-0 flex-1'>
                  <span className='flex items-center gap-2'>
                    <span className='text-[10.5px] font-bold tabular-nums text-muted-foreground/60'>
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className='h-px flex-1 bg-line' aria-hidden />
                  </span>
                  <span className='mt-1.5 block truncate font-display text-[18px] font-semibold leading-tight text-ink transition-colors group-hover:text-brand'>
                    {item.title}
                  </span>
                  <span className='mt-1 block line-clamp-1 text-[12.5px] leading-5 text-muted-foreground'>
                    {item.description ||
                      `Explore ${item.title} degrees and colleges`}
                  </span>
                </span>

                <span className='inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line bg-background text-muted-foreground transition-all group-hover:border-brand group-hover:bg-brand group-hover:text-primary-foreground'>
                  <ArrowUpRight className='h-4 w-4' aria-hidden />
                </span>
              </Link>
            ))}
          </div>
        </div>
      ) : (
        <div className='rounded-[1.5rem] border border-dashed border-line bg-card px-6 py-14 text-center'>
          <BookOpen className='mx-auto mb-3 h-8 w-8 text-muted-foreground/40' />
          <p className='font-display text-xl font-semibold text-ink'>
            Disciplines are being added
          </p>
          <p className='mt-2 text-[14px] text-muted-foreground'>
            Check back soon or browse every degree in the meantime.
          </p>
        </div>
      )}
    </div>
  )
}

export default DisciplineList
