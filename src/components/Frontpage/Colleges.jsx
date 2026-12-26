'use client'
import { getColleges } from '@/app/action'
import { useQuery } from '@tanstack/react-query'
import CollegeCard from '@/ui/molecules/cards/CollegeCard'

const Colleges = () => {
  /**
   * FETCH FEATURED COLLEGES
   * @returns {Promise<*>}
   */
  const fetchFeaturedColleges = async () => {
    const response = await getColleges(true, undefined)
    return response.items
  }

  /**
   * REACT QUERY FUNCTION TO FETCH FEATURED COLLEGES LIST
   */
  const { isLoading: loading, data: featuredColleges } = useQuery({
    queryKey: ['home-page-featured-colleges'],
    queryFn: async () => {
      return await fetchFeaturedColleges()
    },
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
    refetchOnMount: false
  })

  return (
    <section
      className='u-container relative mt-3 mb-6 md:mt-4 md:mb-8'
      aria-labelledby='featured-colleges-title'
    >
      <h2 id='featured-colleges-title' className='mb-3 font-extrabold text-lg'>
        Featured Colleges
      </h2>
      {loading ? (
        <div className='flex h-64 items-center justify-center'>
          <div className='h-12 w-12 animate-spin rounded-full border-b-2 border-brand'></div>
        </div>
      ) : (
        <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'>
          {(featuredColleges ?? [])?.map((college, index) => {
            // Get university name from various possible paths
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
      )}

    </section>
  )
}

export default Colleges
