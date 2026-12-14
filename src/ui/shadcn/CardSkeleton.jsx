import React from 'react'
import { Skeleton } from './Skeleton'

const CardSkeleton = () => {
    return (
        <div className='flex animate-pulse flex-col gap-4 border border-line bg-card p-5'>
            <Skeleton className='aspect-[3/2] w-full rounded-none' />
            <div className='flex flex-col gap-3'>
                <Skeleton className='h-5 w-4/5 rounded-none' />
                <Skeleton className='h-3 w-3/5 rounded-none' />
            </div>
            <div className='mt-2 space-y-2'>
                <Skeleton className='h-3 w-full rounded-none' />
                <Skeleton className='h-3 w-full rounded-none' />
            </div>
            <div className='mt-2 border-t border-line pt-4'>
                <Skeleton className='h-4 w-24 rounded-none' />
            </div>
        </div>
    )
}

export { CardSkeleton }
