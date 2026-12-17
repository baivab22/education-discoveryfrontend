'use client'

import React from 'react'
import { BookOpen, Clock, GraduationCap } from 'lucide-react'
import { DetailHero } from '@/ui/organisms/detail'

const ImageSection = () => {
  const facts = [
    { label: 'Duration', value: '4 years', icon: Clock },
    {
      label: 'Faculty',
      value: 'Humanities and Social Sciences',
      icon: GraduationCap
    },
    { label: 'Study load', value: '72 hours', icon: BookOpen }
  ]

  return (
    <DetailHero
      backHref='/degree'
      backLabel='Degrees'
      eyebrow='Course overview'
      image='/images/course_description.png'
      imageAlt='Bachelor of Computer Application'
      logo='/images/tu.png'
      name='Bachelor of Computer Application'
      subtitle='Tribhuvan University'
      badges={
        <span className='inline-flex items-center rounded-full bg-brand/10 px-2.5 py-1 text-[11px] font-semibold text-brand'>
          BCA
        </span>
      }
      facts={facts}
    >
      <div className='mt-6 rounded-2xl border border-line bg-card p-5 sm:p-7'>
        <p className='eyebrow'>Why study this course?</p>
        <h2 className='mt-3 font-display text-xl font-semibold tracking-[-0.03em] text-ink sm:text-2xl'>
          Build a strong foundation in computing
        </h2>
        <div className='mt-4 space-y-4 text-sm leading-7 text-muted-foreground sm:text-base'>
          <p>
            The BCA program under the faculties of humanities and social
            sciences of Tribhuvan University aims to produce skilled computer
            application users and developers. It spans four years, is divided
            into eight semesters, and is offered in 128+ colleges with 4,500
            seats for enrollment. The medium of instruction and examination of
            BCA is English.
          </p>
          <p>
            Tribhuvan University launched the Bachelor of Computer Application
            (BCA) program from the academic year 2074/75. The objective of the
            program is to produce high quality computer application users and
            developers through a semester-based curriculum delivered over four
            academic years.
          </p>
        </div>
      </div>
    </DetailHero>
  )
}

export default ImageSection
