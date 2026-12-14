import Link from 'next/link'
import Image from 'next/image'
import { ArrowUpRight, GraduationCap } from 'lucide-react'
import SectionHeading from '@/ui/molecules/SectionHeading'

const FeaturedDegree = async () => {
  let degrees = []

  try {
    const response = await fetch(
      `${process.env.baseUrl}/degree?page=1&limit=7`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json'
        },
        next: { revalidate: 3600 }
      }
    )

    if (response.ok) {
      const data = await response.json()
      degrees = data?.items ?? []
    }
  } catch (error) {
    console.error('Error fetching degrees:', error)
  }

  const [featured, ...rest] = degrees

  return (
    <div>
      <SectionHeading
        eyebrow='Popular degrees'
        title='Programs students ask about most.'
        description='Browse the degrees shaping careers in Nepal — then compare colleges, fees, and eligibility in one place.'
        href='/degree'
        linkLabel='All degrees'
      />

      {degrees.length === 0 ? (
        <div className='rounded-[1.5rem] border border-dashed border-line bg-card px-6 py-14 text-center'>
          <GraduationCap className='mx-auto h-8 w-8 text-muted-foreground/40' />
          <p className='mt-3 font-display text-xl font-semibold text-ink'>
            Degrees are being added
          </p>
          <p className='mt-2 text-sm text-muted-foreground'>
            Check back soon or browse every program in the meantime.
          </p>
        </div>
      ) : (
        <div className='grid gap-4 lg:grid-cols-12'>
          {featured && (
            <Link
              href={`/degree/${encodeURIComponent(featured.slug || '')}`}
              className='group relative flex min-h-[320px] flex-col justify-end overflow-hidden rounded-[1.5rem] border border-line bg-sand p-6 shadow-card transition-all duration-300 hover:shadow-lift focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand lg:col-span-5 lg:min-h-[420px]'
            >
              {featured.featured_image ? (
                <Image
                  src={featured.featured_image}
                  alt={featured.title || 'Degree'}
                  fill
                  sizes='(max-width: 1024px) 100vw, 40vw'
                  className='object-cover transition-transform duration-700 ease-soft group-hover:scale-[1.04]'
                />
              ) : (
                <div className='absolute inset-0 bg-brand-sheen' />
              )}
              <div className='absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/25 to-transparent' />

              <span className='absolute left-5 top-5 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/25 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur'>
                <GraduationCap className='h-3.5 w-3.5' aria-hidden />
                Featured degree
              </span>

              <div className='relative'>
                <p className='text-[11px] font-bold uppercase tracking-[0.14em] text-marigold'>
                  {featured.short_name || 'Program'}
                </p>
                <h3 className='mt-2 max-w-[22ch] font-display text-[clamp(1.6rem,2.6vw,2.3rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-white'>
                  {featured.title}
                </h3>
                <div className='mt-5 flex items-center justify-between gap-4'>
                  <span className='text-[13px] font-medium text-white/75'>
                    Compare colleges and eligibility
                  </span>
                  <span className='inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-ink transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5'>
                    <ArrowUpRight className='h-5 w-5' aria-hidden />
                  </span>
                </div>
              </div>
            </Link>
          )}

          <div className='grid gap-4 sm:grid-cols-2 lg:col-span-7'>
            {rest.map((item, index) => (
              <Link
                key={item.id}
                href={`/degree/${encodeURIComponent(item.slug || '')}`}
                className='group relative flex flex-col justify-between overflow-hidden rounded-[1.5rem] border border-line bg-card p-5 transition-all duration-300 hover:-translate-y-1 hover:border-brand/25 hover:shadow-lift focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand'
              >
                <div className='flex items-start justify-between gap-3'>
                  <span className='inline-flex h-10 w-10 items-center justify-center rounded-xl bg-sand font-display text-[13px] font-bold text-brand'>
                    {String(index + 2).padStart(2, '0')}
                  </span>
                  <ArrowUpRight
                    className='h-4 w-4 text-muted-foreground transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand'
                    aria-hidden
                  />
                </div>

                <div className='mt-6'>
                  <p className='text-[10.5px] font-bold uppercase tracking-[0.12em] text-muted-foreground'>
                    {item.short_name || 'Degree'}
                  </p>
                  <h3 className='mt-1.5 line-clamp-2 font-display text-[18px] font-semibold leading-[1.25] tracking-[-0.02em] text-ink transition-colors group-hover:text-brand'>
                    {item.title}
                  </h3>
                  <p className='mt-2 text-[12.5px] font-medium text-muted-foreground'>
                    View program
                  </p>
                </div>
              </Link>
            ))}

            <Link
              href='/degree'
              className='group flex items-center justify-between gap-4 rounded-[1.5rem] border border-brand/20 bg-brand/5 p-5 transition-colors hover:bg-brand/10 sm:col-span-2'
            >
              <div>
                <p className='font-display text-lg font-semibold text-ink'>
                  Looking for something else?
                </p>
                <p className='mt-1 text-[13px] text-muted-foreground'>
                  Browse every degree offered across Nepal.
                </p>
              </div>
              <span className='inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand text-primary-foreground transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5'>
                <ArrowUpRight className='h-5 w-5' aria-hidden />
              </span>
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}

export default FeaturedDegree
