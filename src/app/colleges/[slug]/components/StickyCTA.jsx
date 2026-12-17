'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, GraduationCap } from 'lucide-react'
import { useRouter } from 'next/navigation'

const StickyCTA = ({ college }) => {
  const [isVisible, setIsVisible] = useState(false)
  const router = useRouter()

  useEffect(() => {
    const handleScroll = () => setIsVisible(window.scrollY > 600)

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleApplyClick = () => {
    if (college?.slug) {
      router.push(`/colleges/apply/${college.slug}`)
    }
  }

  return (
    <AnimatePresence>
      {isVisible ? (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className='pointer-events-none fixed bottom-0 left-0 right-0 z-[100] p-4 md:p-6'
        >
          <div className='u-container pointer-events-auto'>
            <div className='flex items-center justify-between gap-4 rounded-2xl border border-line bg-card/95 p-3 shadow-lift backdrop-blur-xl md:px-8 md:py-4'>
              <div className='flex min-w-0 items-center gap-3 md:gap-4'>
                <div className='hidden h-10 w-10 shrink-0 place-items-center rounded-xl border border-line bg-brand/10 text-brand md:grid md:h-12 md:w-12'>
                  <GraduationCap
                    className='h-5 w-5 md:h-6 md:w-6'
                    aria-hidden
                  />
                </div>
                <div className='min-w-0'>
                  <h4 className='max-w-[150px] truncate text-xs font-semibold text-ink sm:max-w-[300px] md:text-sm'>
                    {college?.name}
                  </h4>
                  <div className='mt-0.5 flex items-center gap-2'>
                    <span className='h-1.5 w-1.5 animate-pulse rounded-full bg-brand' />
                    <p className='text-[10px] font-medium text-brand md:text-xs'>
                      Applications Open
                    </p>
                  </div>
                </div>
              </div>

              <div className='flex shrink-0 items-center gap-2 md:gap-3'>
                {college?.website_url ? (
                  <a
                    href={college.website_url}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='hidden min-h-10 items-center gap-2 rounded-xl px-4 text-xs font-semibold text-muted-foreground transition-colors hover:bg-sand hover:text-brand sm:inline-flex'
                  >
                    Visit Website
                  </a>
                ) : null}
                <button
                  type='button'
                  onClick={handleApplyClick}
                  className='btn btn-primary min-h-10 px-5 text-xs md:px-8 md:text-sm'
                >
                  Apply Now
                  <ArrowRight className='h-3.5 w-3.5' aria-hidden />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}

export default StickyCTA
