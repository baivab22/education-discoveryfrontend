import React from 'react'
import { ArrowRight } from 'lucide-react'

const ApplyNow = () => {
  return (
    <div className='u-container w-full pb-10'>
      <div className='rounded-2xl border border-brand/15 bg-brand/5 p-6 sm:p-8'>
        <div className='max-w-2xl'>
          <p className='eyebrow'>Take the next step</p>
          <h2 className='mt-3 font-display text-2xl font-semibold tracking-[-0.03em] text-ink sm:text-3xl'>
            Ready to take the next step toward your future career?
          </h2>
          <p className='mt-3 text-sm leading-7 text-muted-foreground sm:text-base'>
            Apply now and start your journey today. Our admissions team is ready
            to guide you through the process.
          </p>
          <a href='#' className='btn btn-primary mt-6 min-h-11 px-5'>
            Apply now
            <ArrowRight className='h-4 w-4' aria-hidden />
          </a>
        </div>
      </div>
    </div>
  )
}

export default ApplyNow
