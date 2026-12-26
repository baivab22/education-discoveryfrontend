import CollegeCard from '@/ui/molecules/cards/CollegeCard'

const Colleges = ({ colleges = [] }) => (
  <section
    className='u-container relative mt-3 mb-6 md:mt-4 md:mb-8'
    aria-labelledby='featured-colleges-title'
  >
    <h2 id='featured-colleges-title' className='mb-3 font-extrabold text-lg'>
      Featured Colleges
    </h2>
    <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'>
      {colleges.map((college, index) => {
        const universityName =
          college.university?.fullname ||
          college.university?.name ||
          college.University?.fullname ||
          college.University?.name ||
          null

        return (
          <CollegeCard
            key={college.id || index}
            college={{
              ...college,
              university: college.university || college.University
            }}
            universityName={universityName}
            compact
          />
        )
      })}
    </div>
  </section>
)

export default Colleges
