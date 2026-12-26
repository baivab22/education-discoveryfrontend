import { Skeleton } from '@/ui/shadcn/Skeleton'

const UniversityCardShimmer = () => {
  return (
    <div className='w-full overflow-hidden rounded-[1.5rem] border border-line bg-card shadow-card'>
      {/* Image Section */}
      <Skeleton className='aspect-[4/3] w-full rounded-none' />

      {/* Content Section */}
      <div className='p-5 pt-8'>
        {/* Name + verified badge */}
        <div className='mb-3 flex items-start gap-2'>
          <Skeleton className='h-5 w-4/5' />
          <Skeleton className='h-4 w-4 shrink-0 rounded-full' />
        </div>

        {/* Location */}
        <Skeleton className='mb-2 h-3.5 w-1/2' />

        {/* University */}
        <Skeleton className='mb-5 h-3.5 w-3/5' />

        {/* Programs offered */}
        <Skeleton className='mb-2.5 h-3 w-1/3' />
        <div className='flex flex-wrap gap-1.5'>
          <Skeleton className='h-6 w-24 rounded-full' />
          <Skeleton className='h-6 w-20 rounded-full' />
          <Skeleton className='h-6 w-28 rounded-full' />
          <Skeleton className='h-6 w-16 rounded-full' />
        </div>

        {/* Actions */}
        <div className='mt-5 flex items-center gap-2 border-t border-line pt-4'>
          <Skeleton className='h-10 flex-1 rounded-xl' />
          <Skeleton className='h-10 w-20 rounded-xl' />
        </div>
      </div>
    </div>
  )
}

export default UniversityCardShimmer
