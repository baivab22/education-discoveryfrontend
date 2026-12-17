'use client'

import { BookOpen } from 'lucide-react'

const CoursesSection = ({ consultancy }) => {
  const courses = consultancy?.consultancyCourses || []

  if (courses.length === 0) return null

  return (
    <section className='border border-line bg-card p-5 sm:p-7'>
      <p className='eyebrow'>Services</p>
      <h2 className='mt-2 flex items-center gap-2 font-display text-xl font-semibold tracking-[-0.025em] text-ink sm:text-2xl'>
        <BookOpen className='h-5 w-5 text-brand' aria-hidden />
        Offered courses
      </h2>
      <ul className='mt-5 grid gap-2 sm:grid-cols-2'>
        {courses.map((course, index) => (
          <li
            key={index}
            className='flex items-start gap-3 border border-line bg-paper px-4 py-3 text-sm leading-6 text-ink'
          >
            <span className='mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand' />
            {course.title}
          </li>
        ))}
      </ul>
    </section>
  )
}

export default CoursesSection
