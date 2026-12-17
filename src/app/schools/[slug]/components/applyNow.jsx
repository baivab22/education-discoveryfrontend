'use client'

import { useRouter } from 'next/navigation'
import { ArrowRight, ExternalLink, GraduationCap } from 'lucide-react'

const ApplyNow = ({ college }) => {
  const router = useRouter()

  const handleApplyClick = () => {
    if (college?.slug) {
      router.push(`/schools/apply/${college.slug}`)
    }
  }

  return (
    <section className='border border-line bg-card p-5 sm:p-7'>
      <div className='flex flex-wrap items-center justify-between gap-5'>
        <div className='flex items-start gap-4'>
          <span className='grid h-12 w-12 shrink-0 place-items-center bg-brand/10 text-brand'>
            <GraduationCap className='h-6 w-6' aria-hidden />
          </span>
          <div>
            <p className='eyebrow'>Take the next step</p>
            <h2 className='mt-2 font-display text-xl font-semibold tracking-[-0.025em] text-ink sm:text-2xl'>
              Ready to start your journey?
            </h2>
            <p className='mt-2 max-w-xl text-sm leading-6 text-muted-foreground'>
              Join students building their future at{' '}
              {college?.name || 'this school'}.
            </p>
          </div>
        </div>

        <div className='flex w-full flex-wrap gap-2.5 sm:w-auto'>
          {college?.slug && (
            <button
              type='button'
              onClick={handleApplyClick}
              className='btn btn-primary min-h-11 flex-1 px-4 sm:flex-none'
            >
              Apply now <ArrowRight className='h-4 w-4' aria-hidden />
            </button>
          )}
          {college?.website_url && (
            <a
              href={college.website_url}
              target='_blank'
              rel='noopener noreferrer'
              className='btn btn-outline min-h-11 flex-1 px-4 sm:flex-none'
            >
              Visit website <ExternalLink className='h-4 w-4' aria-hidden />
            </a>
          )}
        </div>
      </div>
    </section>
  )
}

export default ApplyNow
