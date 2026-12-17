'use client'

import React from 'react'
import { ArrowRight } from 'lucide-react'

const ApplyNow = ({ degree }) => {
  return (
    <div className='rounded-2xl border border-brand/15 bg-brand/5 p-6 sm:p-8'>
      <div className='max-w-2xl'>
        <p className='eyebrow'>Take the next step</p>
        <h2 className='mt-3 font-display text-2xl font-semibold tracking-[-0.03em] text-ink sm:text-3xl'>
          Ready to move forward?
        </h2>
        <p className='mt-3 text-sm leading-7 text-muted-foreground sm:text-base'>
          Apply for {degree?.title || 'this course'} and start your journey
          today. Our admissions team is ready to guide you through the process.
        </p>

        <a href='#' className='btn btn-primary mt-6 min-h-11 px-5'>
          Apply now
          <ArrowRight className='h-4 w-4' aria-hidden />
        </a>

        <div className='mt-6 flex flex-wrap gap-x-5 gap-y-2 border-t border-line/70 pt-5 text-sm text-muted-foreground'>
          <span>Fast application</span>
          <span>Expert guidance</span>
          <span>Academic support</span>
        </div>
      </div>
    </div>
  )
}

export default ApplyNow
