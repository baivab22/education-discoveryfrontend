'use client'

/**
 * Shared detail-page primitives.
 *
 * Every entity/article detail route should use these building blocks so the
 * whole site follows one visual language: warm paper canvas, token-driven
 * cards, compact section rhythm, rounded image hero, sticky in-page nav.
 *
 * All colors/spacing come from the design tokens in globals.css. Do not use
 * hard-coded hex values in pages that consume these primitives.
 */

import React, { forwardRef, useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import {
  ArrowLeft,
  BadgeCheck,
  ChevronDown,
  ExternalLink,
  MapPin,
  Phone,
  Globe2
} from 'lucide-react'
import { cn } from '@/app/lib/utils'

/* ------------------------------------------------------------------ */
/* Page shell                                                         */
/* ------------------------------------------------------------------ */

export function DetailPage({ children, className }) {
  return (
    <div className={cn('relative min-h-screen bg-paper text-ink', className)}>
      {children}
    </div>
  )
}

export function DetailContainer({ children, className }) {
  return <div className={cn('u-container w-full', className)}>{children}</div>
}

export function BackLink({ href, children = 'Back', onClick, className }) {
  const classes = cn(
    'inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-muted-foreground transition-colors hover:text-brand',
    className
  )

  if (onClick) {
    return (
      <button type='button' onClick={onClick} className={classes}>
        <ArrowLeft className='h-4 w-4' aria-hidden />
        {children}
      </button>
    )
  }

  return (
    <Link href={href || '/'} className={classes}>
      <ArrowLeft className='h-4 w-4' aria-hidden />
      {children}
    </Link>
  )
}

/* ------------------------------------------------------------------ */
/* Hero                                                               */
/* ------------------------------------------------------------------ */

const defaultFallbackImage = '/images/degreeHero.webp'

export function DetailHero({
  backHref,
  backLabel = '',
  eyebrow = 'Details',
  image,
  imageAlt = '',
  logo,
  name,
  verified = false,
  subtitle,
  badges,
  actions,
  facts = [],
  imageClassName,
  children
}) {
  const initials = (name || 'College')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase()

  return (
    <section className='u-container w-full pb-5 pt-4 md:pb-7 md:pt-5'>
      {backHref || backLabel ? (
        <BackLink href={backHref}>{backLabel}</BackLink>
      ) : null}

      <div
        className={cn(
          'relative h-[180px] overflow-hidden rounded-2xl bg-ink sm:h-[240px] lg:h-[300px]',
          imageClassName
        )}
      >
        {image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={image}
            alt={imageAlt || name || ''}
            className='h-full w-full object-cover'
          />
        ) : (
          <div className='flex h-full w-full items-center justify-center bg-gradient-to-br from-brand/35 via-ink to-ink'>
            <span className='flex h-24 w-24 items-center justify-center rounded-3xl border border-white/20 bg-white/10 text-3xl font-bold text-white'>
              {initials}
            </span>
          </div>
        )}
        <div className='pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent' />
        <p className='absolute bottom-5 left-5 text-xs font-semibold uppercase tracking-[0.16em] text-white/90 sm:bottom-7 sm:left-8'>
          {eyebrow}
        </p>
      </div>

      <div className='relative z-10 mx-3 -mt-4 rounded-2xl border border-line bg-card p-4 shadow-card sm:mx-6 sm:-mt-8 sm:p-5 lg:mx-8 lg:flex lg:items-center lg:gap-6 lg:px-7 lg:py-6'>
        <div className='flex min-w-0 flex-1 items-center gap-4 sm:gap-5'>
          {logo ? (
            <div className='relative grid h-[64px] w-[64px] shrink-0 place-items-center rounded-xl border border-line bg-background p-2 sm:h-20 sm:w-20'>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={logo}
                alt={name ? `${name} logo` : ''}
                className='h-full w-full object-contain'
              />
            </div>
          ) : (
            <div className='grid h-[64px] w-[64px] shrink-0 place-items-center rounded-xl border border-brand/20 bg-brand/10 text-lg font-bold text-brand sm:h-20 sm:w-20 sm:text-xl'>
              {initials}
            </div>
          )}

          <div className='min-w-0'>
            <div className='flex flex-wrap items-center gap-x-2 gap-y-1'>
              <h1 className='font-display text-xl font-semibold leading-tight tracking-[-0.035em] text-ink sm:text-2xl lg:text-3xl'>
                {name}
              </h1>
              {verified ? (
                <span className='inline-flex items-center gap-1 rounded-full bg-brand/10 px-2.5 py-1 text-[11px] font-semibold text-brand'>
                  <BadgeCheck className='h-3.5 w-3.5' aria-hidden />
                  Verified
                </span>
              ) : null}
            </div>

            {badges ? (
              <div className='mt-1.5 flex flex-wrap items-center gap-2'>
                {badges}
              </div>
            ) : null}

            {subtitle ? (
              <p className='mt-2 flex items-center gap-1.5 text-sm text-muted-foreground'>
                <MapPin className='h-4 w-4 shrink-0 text-brand' aria-hidden />
                <span className='truncate'>{subtitle}</span>
              </p>
            ) : null}
          </div>
        </div>

        {actions ? (
          <div className='mt-5 flex flex-wrap gap-2.5 lg:mt-0 lg:shrink-0'>
            {actions}
          </div>
        ) : null}
      </div>

      {facts.length > 0 ? <DetailFactGrid facts={facts} /> : null}
      {children}
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Facts, stats, chips                                                 */
/* ------------------------------------------------------------------ */

const iconForFact = {
  phone: Phone,
  website: Globe2,
  location: MapPin
}

export function DetailFactGrid({ facts = [], className }) {
  const items = facts.filter(Boolean)
  if (items.length === 0) return null

  return (
    <dl
      className={cn(
        'mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4',
        className
      )}
    >
      {items.map((fact) => {
        const Icon =
          fact.icon || (fact.kind && iconForFact[fact.kind]) || Globe2

        return (
          <div
            key={fact.label}
            className='min-w-0 rounded-xl border border-line bg-card p-4'
          >
            <dt className='flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-muted-foreground'>
              <Icon className='h-4 w-4 shrink-0 text-brand' aria-hidden />
              {fact.label}
            </dt>
            <dd className='mt-2 break-words text-sm font-medium leading-5 text-ink'>
              {fact.href ? (
                <a
                  href={fact.href}
                  target={fact.external ? '_blank' : undefined}
                  rel={fact.external ? 'noopener noreferrer' : undefined}
                  className='inline-flex items-center gap-1 transition-colors hover:text-brand'
                >
                  <span className='truncate'>{fact.value}</span>
                  {fact.external ? (
                    <ExternalLink
                      className='h-3.5 w-3.5 shrink-0'
                      aria-hidden
                    />
                  ) : null}
                </a>
              ) : (
                fact.value
              )}
            </dd>
          </div>
        )
      })}
    </dl>
  )
}

export function DetailChip({ children, tone = 'neutral', className }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold',
        tone === 'brand' && 'bg-brand/10 text-brand',
        tone === 'accent' && 'bg-marigold/15 text-ochre',
        tone === 'neutral' &&
          'border border-line bg-paper text-muted-foreground',
        className
      )}
    >
      {children}
    </span>
  )
}

/* ------------------------------------------------------------------ */
/* Sections + navigation                                              */
/* ------------------------------------------------------------------ */

export const DetailSection = forwardRef(function DetailSection(
  {
    eyebrow,
    title,
    action,
    children,
    className,
    contentClassName,
    id,
    ...rest
  },
  ref
) {
  return (
    <section
      ref={ref}
      id={id}
      className={cn('border border-line bg-card p-5 sm:p-7', className)}
      {...rest}
    >
      {eyebrow || title || action ? (
        <div className='flex flex-wrap items-end justify-between gap-4'>
          <div>
            {eyebrow ? <p className='eyebrow'>{eyebrow}</p> : null}
            {title ? (
              <h2 className='mt-2 font-display text-xl font-semibold tracking-[-0.025em] text-ink sm:text-2xl'>
                {title}
              </h2>
            ) : null}
          </div>
          {action}
        </div>
      ) : null}
      <div className={cn(eyebrow || title ? 'mt-5' : '', contentClassName)}>
        {children}
      </div>
    </section>
  )
})

/**
 * Sticky in-page section nav. Pass `items` as [{ id, label }] and give each
 * section the matching `id`. Handles active state and smooth scrolling.
 */
export function DetailSubNav({ items = [], offset = 132, className }) {
  const [activeId, setActiveId] = useState('')

  const ids = useMemo(
    () => items.map((item) => item.id).filter(Boolean),
    [items]
  )

  useEffect(() => {
    if (ids.length === 0) return undefined

    const updateActive = () => {
      const marker = window.scrollY + 150
      let active = ''
      ids.forEach((id) => {
        const element = document.getElementById(id)
        if (!element) return
        const top = element.getBoundingClientRect().top + window.scrollY
        if (marker >= top) active = id
      })
      setActiveId((current) => (current === active ? current : active))
    }

    window.addEventListener('scroll', updateActive, { passive: true })
    updateActive()
    return () => window.removeEventListener('scroll', updateActive)
  }, [ids])

  if (items.length === 0) return null

  const goTo = (id) => {
    const element = document.getElementById(id)
    if (!element) return
    setActiveId(id)
    const top = element.getBoundingClientRect().top + window.scrollY - offset
    window.scrollTo({ top, behavior: 'smooth' })
  }

  return (
    <nav
      aria-label='Page sections'
      className={cn(
        'sticky top-[var(--header-h)] z-30 -mx-5 mb-5 border-b border-line bg-paper px-5 py-2 md:mx-0 md:border-x md:border-b md:px-3',
        className
      )}
    >
      <ul className='flex gap-2 overflow-x-auto no-scrollbar'>
        {items.map((item) => (
          <li key={item.id} className='shrink-0'>
            <button
              type='button'
              onClick={() => goTo(item.id)}
              aria-current={activeId === item.id ? 'location' : undefined}
              className={cn(
                'min-h-9 whitespace-nowrap rounded-lg border px-3.5 text-sm font-medium transition-colors',
                activeId === item.id
                  ? 'border-brand bg-brand text-paper'
                  : 'border-transparent bg-transparent text-muted-foreground hover:bg-sand hover:text-ink'
              )}
            >
              {item.label}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  )
}

/* ------------------------------------------------------------------ */
/* Layout helpers                                                     */
/* ------------------------------------------------------------------ */

export function DetailColumns({ children, aside, className, asideClassName }) {
  return (
    <div
      className={cn(
        'grid min-w-0 grid-cols-1 items-start gap-5 xl:grid-cols-[minmax(0,1fr)_270px] xl:gap-7',
        className
      )}
    >
      <div className='min-w-0 space-y-5 md:space-y-6'>{children}</div>
      {aside ? (
        <aside
          className={cn(
            'sticky top-[calc(var(--header-h)+56px)] hidden space-y-4 xl:block',
            asideClassName
          )}
        >
          {aside}
        </aside>
      ) : null}
    </div>
  )
}

export function DetailSideCard({ title, eyebrow, children, className }) {
  return (
    <div
      className={cn('overflow-hidden border border-line bg-card', className)}
    >
      <div className='border-b border-line px-4 py-3'>
        {eyebrow ? <p className='eyebrow'>{eyebrow}</p> : null}
        <h2 className='text-sm font-semibold text-ink'>{title}</h2>
      </div>
      <div className='p-4'>{children}</div>
    </div>
  )
}

export function RelatedBand({
  eyebrow = 'Keep exploring',
  title,
  description,
  actions,
  children,
  className
}) {
  return (
    <section
      className={cn('border-y border-line bg-sand py-10 md:py-14', className)}
    >
      <div className='u-container'>
        <div className='mb-5 flex items-end justify-between gap-4 sm:mb-7'>
          <div>
            <p className='eyebrow'>{eyebrow}</p>
            <h2 className='mt-2 font-display text-2xl font-semibold tracking-[-0.035em] text-ink sm:text-3xl'>
              {title}
            </h2>
            {description ? (
              <p className='mt-2 max-w-xl text-sm leading-6 text-muted-foreground'>
                {description}
              </p>
            ) : null}
          </div>
          {actions}
        </div>
        {children}
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Accordion + prose                                                   */
/* ------------------------------------------------------------------ */

export function DetailAccordion({ items = [], idPrefix = 'detail-accordion' }) {
  const [openIndex, setOpenIndex] = useState(null)
  if (!items.length) return null

  return (
    <div className='divide-y divide-line border-y border-line'>
      {items.map((item, index) => {
        const isOpen = openIndex === index
        const answerId = `${idPrefix}-answer-${index}`
        return (
          <article key={item.id || index} className='py-1'>
            <h3>
              <button
                type='button'
                onClick={() => setOpenIndex(isOpen ? null : index)}
                aria-expanded={isOpen}
                aria-controls={answerId}
                className='flex min-h-14 w-full items-center justify-between gap-4 py-3 text-left text-sm font-semibold text-ink transition-colors hover:text-brand sm:text-base'
              >
                <span>{item.question}</span>
                <ChevronDown
                  className={cn(
                    'h-4 w-4 shrink-0 text-brand transition-transform',
                    isOpen && 'rotate-180'
                  )}
                  aria-hidden
                />
              </button>
            </h3>
            {isOpen ? (
              <div
                id={answerId}
                className='pb-4 pr-8 text-sm leading-6 text-muted-foreground'
              >
                {item.answer}
              </div>
            ) : null}
          </article>
        )
      })}
    </div>
  )
}
