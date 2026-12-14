import React from 'react'
import CollegeCard from '@/ui/molecules/cards/CollegeCard'
import SectionHeading from '@/ui/molecules/SectionHeading'
import { getFeaturedCollege } from '@/app/[[...home]]/action'

const FeaturedAdmission = async () => {
  let data = []

  try {
    const response = await getFeaturedCollege()
    data = response.items || []
  } catch (error) {
    console.error('Error fetching Top Picks colleges:', error)
  }

  return (
    <div>
      <SectionHeading
        eyebrow='Featured colleges'
        title='Popular places to start your search'
        description='Explore trusted college profiles, compare programs, and find the details that matter before you apply.'
        href='/colleges'
        linkLabel='Browse all colleges'
      />

      {data.length > 0 ? (
        <div className='grid auto-rows-fr grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3 md:gap-6'>
          {data.map((item) => (
            <CollegeCard key={item.id} college={item} />
          ))}
        </div>
      ) : (
        <div className='rounded-3xl border border-dashed border-line bg-card px-6 py-16 text-center shadow-sm'>
          <p className='font-display text-2xl font-semibold text-ink'>
            No featured colleges right now
          </p>
          <p className='mx-auto mt-3 max-w-md text-[15px] leading-7 text-muted-foreground'>
            Search the college directory to compare institutions across Nepal and discover the right fit.
          </p>
        </div>
      )}
    </div>
  )
}

export default FeaturedAdmission
