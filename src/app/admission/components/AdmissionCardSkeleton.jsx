import { Skeleton } from '@/ui/shadcn/Skeleton'

const AdmissionCardSkeleton = () => {
  return (
    <div className='flex h-full animate-pulse flex-col overflow-hidden border border-line bg-card'>
      <Skeleton className='aspect-[16/9] w-full rounded-none' />
      <div className='flex flex-1 flex-col p-5'>
        <div className='mb-4 flex items-start gap-3'>
          <Skeleton className='h-10 w-10 flex-shrink-0 rounded-none' />
          <div className='flex-1 space-y-2'>
            <Skeleton className='h-5 w-4/5 rounded-none' />
            <Skeleton className='h-3 w-3/5 rounded-none' />
          </div>
        </div>
        <Skeleton className='mb-5 h-6 w-36 rounded-none' />
        <div className='mt-auto flex gap-2 border-t border-line pt-4'>
          <Skeleton className='h-9 flex-1 rounded-none' />
          <Skeleton className='h-9 flex-1 rounded-none' />
        </div>
      </div>
    </div>
  )
}

export default AdmissionCardSkeleton
