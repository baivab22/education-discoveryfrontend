'use client'

import HTMLRenderer from '@/ui/HTMLRenderer'

const OverviewSection = ({ consultancy }) => {
  const description = consultancy?.description || ''

  if (!description) return null

  return (
    <section className='border border-line bg-card p-5 sm:p-7'>
      <p className='eyebrow'>About the consultancy</p>
      <h2 className='mt-2 font-display text-xl font-semibold tracking-[-0.025em] text-ink sm:text-2xl'>
        Overview
      </h2>
      <div className='prose mt-5 max-w-none'>
        <HTMLRenderer html={description} className='mt-0' />
      </div>
    </section>
  )
}

export default OverviewSection
