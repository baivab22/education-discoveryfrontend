'use client'

import React from 'react'
import Link from 'next/link'
import HTMLRenderer from '@/ui/HTMLRenderer'
import { DetailSection } from '@/ui/organisms/detail'

const Syllabus = ({ degree }) => {
  const groupedSyllabus = degree?.syllabus?.reduce((acc, course) => {
    const year = course.year
    const semester = course.semester

    if (!acc[year]) acc[year] = {}

    if (semester === 0) {
      if (!acc[year].yearly) acc[year].yearly = []
      acc[year].yearly.push(course)
    } else {
      if (!acc[year][semester]) acc[year][semester] = []
      acc[year][semester].push(course)
    }
    return acc
  }, {})

  if (!groupedSyllabus || Object.keys(groupedSyllabus).length === 0) {
    return null
  }

  return (
    <DetailSection id='syllabus' eyebrow='Academic structure' title='Syllabus'>
      <div className='space-y-10'>
        {Object.entries(groupedSyllabus)
          .sort(([a], [b]) => Number(a) - Number(b))
          .map(([year, semesters]) => (
            <div key={year} className='relative border-l-2 border-line pl-6'>
              <div className='absolute -left-[9px] top-0 h-4 w-4 rounded-full border-4 border-card bg-brand shadow-sm' />
              <h3 className='font-display text-lg font-semibold text-ink'>
                Year {year}
              </h3>

              <div className='mt-5 space-y-6'>
                {semesters.yearly ? (
                  <div>
                    <h4 className='mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground'>
                      Yearly courses
                    </h4>
                    <div className='grid grid-cols-1 gap-3 md:grid-cols-2'>
                      {semesters.yearly.map((course) => (
                        <CourseCard key={course.id} course={course} />
                      ))}
                    </div>
                  </div>
                ) : null}

                {Object.entries(semesters)
                  .filter(([key]) => key !== 'yearly')
                  .sort(([a], [b]) => Number(a) - Number(b))
                  .map(([semester, courses]) => (
                    <div key={semester}>
                      <h4 className='mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground'>
                        Semester {semester}
                      </h4>
                      <div className='grid grid-cols-1 gap-3 md:grid-cols-2'>
                        {courses.map((course) => (
                          <CourseCard key={course.id} course={course} />
                        ))}
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          ))}
      </div>
    </DetailSection>
  )
}

const CourseCard = ({ course }) => {
  const title = course?.programCourse?.title || 'Untitled course'
  const credits = course?.programCourse?.credits
  const slug = course?.programCourse?.slug
  const description = course?.programCourse?.description

  const content = (
    <div className='group h-full rounded-xl border border-line bg-background p-4 transition-all hover:border-brand/25 hover:bg-sand/60'>
      <div className='flex items-start justify-between gap-3'>
        <h4 className='font-display text-base font-semibold leading-6 text-ink transition-colors group-hover:text-brand'>
          {title}
        </h4>
        {course.is_elective ? (
          <span className='shrink-0 rounded-full bg-accent/15 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-accent-foreground'>
            Elective
          </span>
        ) : null}
      </div>

      <p className='mt-2 text-sm text-muted-foreground'>
        Credits:{' '}
        <span className='font-medium text-ink'>{credits || 'N/A'}</span>
      </p>

      {description ? (
        <div className='mt-3 line-clamp-2 text-sm text-muted-foreground [&_*]:m-0 [&_*]:inline [&_*]:text-sm [&_*]:font-normal [&_*]:leading-6 [&_*]:text-muted-foreground'>
          <HTMLRenderer html={description} className='[&_p]:mb-0' />
        </div>
      ) : null}
    </div>
  )

  if (slug) {
    return (
      <Link href={`/degree/single-subject/${slug}`} className='block h-full'>
        {content}
      </Link>
    )
  }

  return content
}

export default Syllabus
