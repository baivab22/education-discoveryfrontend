'use client'

import { ExternalLink, MessageCircle } from 'lucide-react'

const ContactNow = ({ consultancy }) => {
  const hasWebsite = !!consultancy?.website_url

  return (
    <section className='border border-line bg-card p-5 sm:p-7'>
      <div className='flex flex-wrap items-center justify-between gap-5'>
        <div className='flex items-start gap-4'>
          <span className='grid h-12 w-12 shrink-0 place-items-center bg-brand/10 text-brand'>
            <MessageCircle className='h-6 w-6' aria-hidden />
          </span>
          <div>
            <p className='eyebrow'>Get in touch</p>
            <h2 className='mt-2 font-display text-xl font-semibold tracking-[-0.025em] text-ink sm:text-2xl'>
              Ready to start your journey?
            </h2>
            <p className='mt-2 max-w-xl text-sm leading-6 text-muted-foreground'>
              We&apos;re here to help you take the next step.
            </p>
          </div>
        </div>

        {hasWebsite && (
          <a
            href={consultancy.website_url}
            target='_blank'
            rel='noopener noreferrer'
            className='btn btn-primary min-h-11'
          >
            Visit website <ExternalLink className='h-4 w-4' aria-hidden />
          </a>
        )}
      </div>
    </section>
  )
}

export default ContactNow
