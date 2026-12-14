'use client'

import React from 'react'
import EventCard from '@/ui/molecules/cards/EventCard'
import Pagination from '@/ui/molecules/common/Pagination'
import { GridSkeleton } from '@/ui/shadcn/GridSkeleton'
import EventCardSkeleton from '@/ui/shadcn/EventCardSkeleton'
import Link from 'next/link'
import { Calendar } from 'lucide-react'
import EmptyState from '@/ui/shadcn/EmptyState'

const FeaturedEvents = ({ events, featuredEvents = [], loading, pagination, onPageChange, searchQuery }) => {
  // Filter out featured events from the main events list to avoid duplication
  const regularEvents = events?.filter(event =>
    !featuredEvents.some(fe => fe.id === event.id)
  ) || []

  // Helper to render a grid of events
  const renderEventGrid = (title, eventList) => (
    <div className='mb-12 last:mb-0'>
      <div className='mb-6 flex items-baseline gap-3 border-b border-line pb-3'>
        <h2 className='font-serif text-[26px] leading-none tracking-[-0.02em] text-ink'>
          {title}
        </h2>
        <span className='text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground'>
          {eventList.length}
        </span>
      </div>
      <div className='grid w-full grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'>
        {eventList.map((event, index) => (
          <Link href={`/events/${event.slug}`} key={index} className='h-full'>
            <div className='h-full'>
              <EventCard event={event} />
            </div>
          </Link>
        ))}
      </div>
    </div>
  )

  return (
    <div className='mb-8'>
      {loading ? (
        <div className='py-2'>
          <GridSkeleton count={8} className='grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'>
            <EventCardSkeleton />
          </GridSkeleton>
        </div>
      ) : events && events.length > 0 ? (
        <>
          {/* Featured Section - This Week Events */}
          {!searchQuery && featuredEvents.length > 0 && renderEventGrid('This week', featuredEvents)}

          {/* Regular Section */}
          {regularEvents.length > 0 && renderEventGrid(searchQuery ? 'Search results' : 'Latest events', regularEvents)}
        </>
      ) : (
        <EmptyState
          icon={Calendar}
          title='No events found'
          description={searchQuery ? `No events match your search "${searchQuery}". Please try another keyword.` : "We couldn't find any events scheduled. Please check back later."}
          className='mb-12'
          action={searchQuery ? {
            label: 'Clear search',
            onClick: () => onPageChange(1, '') // This will be handled in the parent
          } : null}
        />
      )}

      {pagination && pagination.totalPages > 1 && (
        <div className='mt-14 flex justify-center border-t border-line pt-8'>
          <Pagination
            currentPage={pagination.currentPage}
            totalPages={pagination.totalPages}
            onPageChange={onPageChange}
          />
        </div>
      )}
    </div>
  )
}

export default FeaturedEvents
