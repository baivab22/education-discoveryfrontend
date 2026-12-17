'use client'

import { useRouter } from 'next/navigation'
import { ArrowRight, GraduationCap } from 'lucide-react'

const ProgramSection = ({ college }) => {
  const router = useRouter()

  if (!college?.collegeCourses || college.collegeCourses.length === 0) {
    return null
  }

  return (
    <section className='border border-line bg-card p-5 sm:p-7'>
      <p className='eyebrow'>Find your course</p>
      <h2 className='mt-2 font-display text-xl font-semibold tracking-[-0.025em] text-ink sm:text-2xl'>
        Programs offered
      </h2>

      <div className='mt-5 grid gap-3 sm:grid-cols-2'>
        {college.collegeCourses.map((course, index) => (
          <article
            key={course.id || index}
            className='flex flex-col border border-line bg-paper p-4 sm:p-5'
          >
            <div className='flex items-start gap-3'>
              <span className='grid h-10 w-10 shrink-0 place-items-center bg-brand/10 text-brand'>
                <GraduationCap className='h-5 w-5' aria-hidden />
              </span>
              <button
                type='button'
                onClick={() => router.push(`/degree/${course?.program?.title}`)}
                className='min-w-0 flex-1 text-left text-base font-semibold leading-6 text-ink transition-colors hover:text-brand'
              >
                {course?.program?.title || 'Program details'}
              </button>
            </div>
            <button
              type='button'
              onClick={() =>
                router.push(`/schools/apply/${college.slug}/${course.id}`)
              }
              className='mt-auto inline-flex min-h-10 items-center gap-2 pt-4 text-sm font-semibold text-brand transition-colors hover:text-brand-dark'
            >
              Apply now <ArrowRight className='h-4 w-4' aria-hidden />
            </button>
          </article>
        ))}
      </div>
    </section>
  )
}

export default ProgramSection
