import { Skeleton } from '@/ui/shadcn/Skeleton'

export const ShimmerCard = () => {
  return (
    <div className='flex w-full flex-col overflow-hidden border border-line bg-card'>
      {/* Image Section */}
      <Skeleton className='aspect-[16/10] w-full rounded-none' />

      {/* Content Section */}
      <div className='p-5'>
        <Skeleton className='mb-3 h-5 w-4/5 rounded-none' />
        <Skeleton className='mb-6 h-3 w-3/5 rounded-none' />

        <div className='flex gap-3 border-t border-line pt-4'>
          <Skeleton className='h-9 flex-1 rounded-none' />
          <Skeleton className='h-9 flex-1 rounded-none' />
        </div>
      </div>
    </div>
  )
}
