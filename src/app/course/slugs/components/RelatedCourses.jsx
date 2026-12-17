import React from 'react'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { RelatedBand } from '@/ui/organisms/detail'

const items = [
  {
    title: 'BSc CSIT',
    href: '/degree',
    description: 'Explore computer science and information technology programs.'
  },
  {
    title: 'BIM',
    href: '/degree',
    description: 'A blend of IT and management for modern careers.'
  },
  {
    title: 'BIT',
    href: '/degree',
    description: 'Information technology with practical, industry focus.'
  }
]

const RelatedCourses = () => {
  return (
    <RelatedBand
      eyebrow='Explore more'
      title='Other courses you might like'
      description='Discover related courses and degrees that match your interests.'
    >
      <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-3'>
        {items.map((item) => (
          <Link
            key={item.title}
            href={item.href}
            className='group rounded-2xl border border-line bg-card p-5 transition-all hover:-translate-y-0.5 hover:border-brand/25 hover:shadow-card'
          >
            <div className='mb-4 grid h-20 place-items-center rounded-xl border border-line bg-background p-3'>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src='/images/islington.png'
                alt={item.title}
                className='h-full w-auto object-contain'
              />
            </div>
            <h3 className='font-display text-lg font-semibold text-ink transition-colors group-hover:text-brand'>
              {item.title}
            </h3>
            <p className='mt-2 text-sm leading-6 text-muted-foreground'>
              {item.description}
            </p>
            <span className='mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand'>
              Explore
              <ArrowUpRight className='h-4 w-4' aria-hidden />
            </span>
          </Link>
        ))}
      </div>
    </RelatedBand>
  )
}

export default RelatedCourses
