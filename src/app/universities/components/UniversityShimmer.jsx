'use client'

const UniversityShimmer = () => {
  return (
    <div className='flex h-full animate-pulse flex-col overflow-hidden border border-line bg-card'>
      <div className='aspect-[16/10] bg-sand' />
      <div className='flex flex-col gap-4 p-5'>
        <div className='h-5 w-3/4 bg-sand' />
        <div className='h-3 w-1/2 bg-sand' />
        <div className='mt-4 flex gap-3 border-t border-line pt-4'>
          <div className='h-9 flex-1 bg-sand' />
          <div className='h-9 flex-1 bg-sand' />
        </div>
      </div>
    </div>
  )
}

export default UniversityShimmer
