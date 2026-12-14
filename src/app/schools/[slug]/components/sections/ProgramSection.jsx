import { useRouter } from 'next/navigation'
import React from 'react'

const ProgramSection = ({ college }) => {
  const route = useRouter()

  const handleApply = (id) => {
    route.push(`/schools/apply/${college.slug}/${id}`)
  }
  const handleDegree = (degree) => {
    route.push(`/degree/${degree}`)
  }

  if (!college?.collegeCourses || college.collegeCourses.length === 0) {
    return null
  }

  return (
    <div className='bg-white rounded-md border p-6'>
      <h2 className='text-xl font-bold text-gray-900 mb-6'>
        Offered Programs
      </h2>

      <div className='grid grid-cols-1 gap-6 sm:grid-cols-2 lg:gap-8'>
        {college.collegeCourses.map((course, index) => (
          <div
            key={index}
            className='group flex flex-col justify-between rounded-2xl border border-gray-100 bg-gray-50 p-6 transition-all duration-200 hover:border-[#1E7167]/20 hover:bg-white hover:shadow-md'
          >
            <div>
              <h3
                onClick={() => handleDegree(course?.program?.title)}
                className='text-base font-semibold text-gray-800 cursor-pointer group-hover:text-[#1E7167] transition-colors leading-snug mb-4'
              >
                {course.program.title}
              </h3>
            </div>
            <button
              onClick={() => handleApply(course.id)}
              type='button'
              className='w-full sm:w-max bg-[#1E7167] hover:bg-[#175A52] text-white text-sm font-medium py-2.5 px-6 rounded-md transition-all active:scale-95 shadow-sm'
            >
              Apply Now
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ProgramSection
