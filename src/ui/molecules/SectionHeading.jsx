import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

const SectionHeading = ({
  eyebrow,
  title,
  description,
  href,
  linkLabel = 'View all',
  className = '',
  align = 'left',
  children
}) => (
  <div
    className={`mb-8 flex flex-col gap-5 md:mb-10 md:flex-row md:items-end md:justify-between ${
      align === 'center' ? 'text-center md:flex-col md:items-center' : ''
    } ${className}`}
  >
    <div className={`max-w-2xl ${align === 'center' ? 'mx-auto' : ''}`}>
      {eyebrow && <p className='eyebrow'>{eyebrow}</p>}
      <h2 className='display-title mt-3 text-[clamp(1.9rem,3.6vw,3rem)]'>
        {title}
      </h2>
      {description && (
        <p className='mt-3 max-w-xl text-[15px] leading-7 text-muted-foreground md:text-base'>
          {description}
        </p>
      )}
    </div>

    {(href || children) && (
      <div
        className={`flex flex-wrap items-center gap-2.5 md:pb-1 ${
          align === 'center' ? 'md:justify-center' : ''
        }`}
      >
        {children}
        {href && (
          <Link
            href={href}
            className='group inline-flex items-center gap-2 rounded-full border border-line bg-card py-1.5 pl-4 pr-1.5 text-[13px] font-semibold text-ink transition-all hover:border-brand/30 hover:bg-sand hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand'
          >
            {linkLabel}
            <span className='inline-flex h-8 w-8 items-center justify-center rounded-full bg-sand text-brand transition-all group-hover:bg-brand group-hover:text-primary-foreground'>
              <ArrowRight className='h-4 w-4' aria-hidden />
            </span>
          </Link>
        )}
      </div>
    )}
  </div>
)

export default SectionHeading
