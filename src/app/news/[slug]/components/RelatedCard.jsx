import { ArrowUpRight, CalendarDays } from 'lucide-react'

const RelatedCard = ({ image, date, description, title }) => {
  return (
    <article className='group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-card transition-colors hover:border-brand/40'>
      <div className='aspect-[16/10] overflow-hidden bg-sand'>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={image || '/images/cover-placeholder.svg'}
          alt={title}
          className='h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]'
        />
      </div>

      <div className='flex flex-1 flex-col p-5'>
        {date ? (
          <p className='mb-2 inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground'>
            <CalendarDays
              className='h-3.5 w-3.5 shrink-0 text-brand'
              aria-hidden
            />
            {date}
          </p>
        ) : null}

        <h3 className='font-display text-lg font-semibold leading-snug text-ink transition-colors group-hover:text-brand'>
          {title}
        </h3>

        {description ? (
          <p className='mt-2 line-clamp-3 text-sm leading-6 text-muted-foreground'>
            {description}
          </p>
        ) : null}

        <span className='mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-brand'>
          Read Story
          <ArrowUpRight className='h-4 w-4' aria-hidden />
        </span>
      </div>
    </article>
  )
}

export default RelatedCard
