import React from 'react'
import { Skeleton } from './Skeleton'

const EventCardSkeleton = () => {
    return (
        <div className='flex h-full flex-col overflow-hidden border border-line bg-card'>
            {/* Top Section: Image */}
            <div className='relative h-[200px] w-full'>
                <Skeleton className='h-full w-full rounded-none' />
                <div className='absolute left-3 top-3'>
                    <Skeleton className='h-5 w-16 rounded-none' />
                </div>
            </div>

            <div className='flex flex-1 flex-col gap-3 p-5'>
                <Skeleton className='h-3 w-24 rounded-none' />
                <Skeleton className='h-5 w-full rounded-none' />
                <Skeleton className='h-3 w-3/4 rounded-none' />

                <div className='mt-2 space-y-2'>
                    <Skeleton className='h-3 w-full rounded-none' />
                    <Skeleton className='h-3 w-5/6 rounded-none' />
                </div>

                {/* Footer Section */}
                <div className='mt-auto flex justify-between border-t border-line pt-4'>
                    <Skeleton className='h-4 w-12 rounded-none' />
                    <Skeleton className='h-4 w-12 rounded-none' />
                </div>
            </div>
        </div>
    )
}

export default EventCardSkeleton
