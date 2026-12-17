import React from 'react'
import { DetailSection } from '@/ui/organisms/detail'

const syllabusData = [
  {
    year: 'Year 1',
    courses: [
      {
        title: 'Computer Fundamentals and Application',
        code: 'CASC101',
        credits: '30'
      },
      { title: 'Society and Technology', code: 'CASC102', credits: '30' },
      { title: 'English I', code: 'CACS103', credits: '30' },
      { title: 'Mathematics I', code: 'CAMT104', credits: '30' }
    ]
  },
  {
    year: 'Year 2',
    courses: [
      { title: 'C Programming', code: 'CACS151', credits: '30' },
      { title: 'Financial Accounting', code: 'CAAC152', credits: '30' },
      { title: 'English II', code: 'CAEN153', credits: '30' },
      { title: 'Mathematics II', code: 'CAMT154', credits: '30' }
    ]
  },
  {
    year: 'Year 3',
    courses: [
      {
        title: 'Data Structures and Algorithms',
        code: 'CACS201',
        credits: '30'
      },
      { title: 'Probability and Statistics', code: 'CAST202', credits: '30' },
      { title: 'System Analysis and Design', code: 'CACS203', credits: '30' },
      { title: 'OOP in Java', code: 'CACS204', credits: '30' }
    ]
  },
  {
    year: 'Year 4',
    courses: [
      { title: 'Operating Systems', code: 'CACS251', credits: '30' },
      { title: 'Numerical Methods', code: 'CACS252', credits: '30' },
      { title: 'Software Engineering', code: 'CACS253', credits: '30' },
      { title: 'Scripting Language', code: 'CACS254', credits: '30' }
    ]
  }
]

const Syllabus = () => {
  return (
    <div className='u-container w-full pb-16 pt-2 md:pt-4'>
      <DetailSection
        id='syllabus'
        eyebrow='Academic structure'
        title='Syllabus'
      >
        <div className='space-y-10'>
          {syllabusData.map((group) => (
            <div
              key={group.year}
              className='relative border-l-2 border-line pl-6'
            >
              <div className='absolute -left-[9px] top-0 h-4 w-4 rounded-full border-4 border-card bg-brand shadow-sm' />
              <h3 className='font-display text-lg font-semibold text-ink'>
                {group.year}
              </h3>
              <div className='mt-5 grid grid-cols-1 gap-3 md:grid-cols-2'>
                {group.courses.map((course) => (
                  <div
                    key={`${group.year}-${course.code}`}
                    className='rounded-xl border border-line bg-background p-4'
                  >
                    <h4 className='font-display text-base font-semibold leading-6 text-ink'>
                      {course.title}
                    </h4>
                    <p className='mt-2 text-sm text-muted-foreground'>
                      Course code:{' '}
                      <span className='font-medium text-ink'>
                        {course.code}
                      </span>
                    </p>
                    <p className='mt-1 text-sm text-muted-foreground'>
                      Credits:{' '}
                      <span className='font-medium text-ink'>
                        {course.credits}
                      </span>
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </DetailSection>
    </div>
  )
}

export default Syllabus
