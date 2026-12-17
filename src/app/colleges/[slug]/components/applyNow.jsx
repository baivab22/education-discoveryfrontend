'use client'

import { ArrowRight, GraduationCap } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'

const ApplyNow = ({ college }) => {
  const router = useRouter()

  const handleApplyClick = () => {
    if (college?.slug) {
      router.push(`/colleges/apply/${college.slug}`)
    }
  }

  return (
    <section className='u-container w-full pb-6 pt-2'>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className='overflow-hidden rounded-2xl border border-line bg-brand-sheen shadow-card'
      >
        <div className='relative flex flex-col items-center justify-between gap-8 p-6 sm:p-8 md:flex-row md:p-10'>
          <div className='relative z-10 min-w-0 text-center md:text-left'>
            <div className='mb-4 flex items-center justify-center gap-3 md:justify-start'>
              <span className='grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-paper/20 bg-paper/10 text-paper'>
                <GraduationCap className='h-5 w-5' aria-hidden />
              </span>
              <p className='eyebrow !text-paper/80'>Next step</p>
            </div>
            <h2 className='font-display text-2xl font-semibold leading-tight tracking-[-0.035em] text-paper sm:text-3xl'>
              Ready to start your journey?
            </h2>
            <p className='mx-auto mt-3 max-w-xl text-sm leading-6 text-paper/85 md:mx-0'>
              Take the next step toward your future career. Join students who
              have chosen excellence at {college?.name || 'this college'}.
            </p>
          </div>

          <div className='relative z-10 flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:flex-row'>
            {college?.slug ? (
              <button
                type='button'
                onClick={handleApplyClick}
                className='btn btn-primary min-h-11 w-full px-5 sm:w-auto'
              >
                Apply Now
                <ArrowRight className='h-4 w-4' aria-hidden />
              </button>
            ) : null}

            {college?.website_url ? (
              <a
                href={college.website_url}
                target='_blank'
                rel='noopener noreferrer'
                className='btn btn-outline min-h-11 w-full border-paper/30 bg-paper/5 px-5 text-paper hover:border-paper/50 hover:bg-paper/10 hover:text-paper sm:w-auto'
              >
                Visit Website
                <ArrowRight className='h-4 w-4' aria-hidden />
              </a>
            ) : null}
          </div>
        </div>
      </motion.div>
    </section>
  )
}

export default ApplyNow
