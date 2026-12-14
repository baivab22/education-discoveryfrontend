import { Skeleton } from '@/ui/shadcn/Skeleton'

const UniversityCardShimmer = () => {
  return (
    <div className='w-full overflow-hidden rounded-2xl border border-line bg-card shadow-card'>
      {/* Image Section */}
      <Skeleton className='aspect-[16/9] w-full rounded-none' />

      {/* Content Section */}
      <div className='p-5'>
        <Skeleton className='mb-3 h-5 w-4/5' />
        <Skeleton className='mb-5 h-3 w-3/5' />

        <div className='flex gap-2'>
          <Skeleton className='h-5 w-12 rounded-none' />
          <Skeleton className='h-5 w-12 rounded-none' />
          <Skeleton className='h-5 w-12 rounded-none' />
        </div>

        <div className='mt-5 flex items-center justify-between border-t border-line pt-4'>
          <Skeleton className='h-3 w-14 rounded-none' />
          <Skeleton className='h-3 w-20 rounded-none' />
        </div>
      </div>
    </div>
  )
}

export default UniversityCardShimmer
