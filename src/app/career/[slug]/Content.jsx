'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useSelector } from 'react-redux'
import { Briefcase, CalendarDays, CheckCircle2 } from 'lucide-react'
import HTMLRenderer from '@/ui/HTMLRenderer'
import ShareSection from '@/ui/organisms/common/ShareSection'
import {
  DetailChip,
  DetailColumns,
  DetailContainer,
  DetailHero,
  DetailPage,
  DetailSection,
  DetailSideCard,
  DetailSubNav
} from '@/ui/organisms/detail'
import { formatDate } from '@/utils/date.util'
import ApplyCareerModal from '../components/ApplyCareerModal'

const CareerContent = ({ data }) => {
  const [applyModalOpen, setApplyModalOpen] = useState(false)
  const user = useSelector((state) => state.user?.data)

  const isInactive = data?.status === 'inactive'
  const isOpen = data?.status === 'open'
  const hasApplied = Boolean(data?.hasApplied)
  const statusLabel = isOpen ? 'Open Position' : 'Closed Position'
  const postedDate = formatDate(data?.createdAt)

  const facts = [
    {
      label: 'Status',
      value: statusLabel,
      icon: Briefcase
    },
    postedDate && {
      label: 'Posted',
      value: postedDate,
      icon: CalendarDays
    }
  ].filter(Boolean)

  const sections = [
    data?.description && { id: 'overview', label: 'Overview' },
    data?.content && { id: 'details', label: 'Role details' },
    { id: 'application', label: 'Application' }
  ].filter(Boolean)

  const aside = (
    <DetailSideCard title='Apply for this role' eyebrow='Take action'>
      <div className='space-y-4'>
        <div className='flex items-center justify-between gap-3 border-b border-line pb-3'>
          <span className='text-xs font-semibold uppercase tracking-[0.1em] text-muted-foreground'>
            Status
          </span>
          <DetailChip tone={isOpen ? 'brand' : 'neutral'}>
            {statusLabel}
          </DetailChip>
        </div>
        {postedDate ? (
          <div className='flex items-center justify-between gap-3 border-b border-line pb-3'>
            <span className='text-xs font-semibold uppercase tracking-[0.1em] text-muted-foreground'>
              Posted
            </span>
            <span className='text-right text-sm font-semibold text-ink'>
              {postedDate}
            </span>
          </div>
        ) : null}
        {isInactive ? (
          <button type='button' disabled className='btn btn-outline w-full'>
            Expired
          </button>
        ) : hasApplied ? (
          <button type='button' disabled className='btn btn-outline w-full'>
            Already Applied
          </button>
        ) : user ? (
          <button
            type='button'
            onClick={() => setApplyModalOpen(true)}
            className='btn btn-primary w-full'
          >
            Apply Now
          </button>
        ) : (
          <Link href='/sign-in' className='btn btn-primary w-full'>
            Sign in to Apply
          </Link>
        )}
      </div>
    </DetailSideCard>
  )

  return (
    <DetailPage>
      <DetailHero
        backHref='/career'
        backLabel='Back to Careers'
        eyebrow='Career opportunity'
        image={data?.featuredImage}
        name={data?.title ?? ''}
        badges={
          <>
            <DetailChip tone={isOpen ? 'brand' : 'neutral'}>
              {statusLabel}
            </DetailChip>
            {postedDate ? (
              <DetailChip tone='neutral'>Posted {postedDate}</DetailChip>
            ) : null}
          </>
        }
        facts={facts}
      />

      <DetailContainer className='space-y-5 pb-16 pt-2 md:space-y-6 md:pt-4'>
        <DetailSubNav items={sections} />

        <DetailColumns aside={aside}>
          {data?.description ? (
            <DetailSection
              id='overview'
              eyebrow='Role'
              title='Position Overview'
            >
              <HTMLRenderer html={data.description} />
            </DetailSection>
          ) : null}

          {data?.content ? (
            <DetailSection
              id='details'
              eyebrow='Role details'
              title='What you will do'
            >
              <HTMLRenderer html={data.content} />
            </DetailSection>
          ) : null}

          <DetailSection
            id='application'
            eyebrow='Next step'
            title='Application'
          >
            <div className='rounded-xl border border-line bg-sand p-5 text-center sm:p-7'>
              {isInactive ? (
                <div className='mx-auto max-w-xl'>
                  <CheckCircle2
                    className='mx-auto h-10 w-10 text-brand'
                    aria-hidden
                  />
                  <h3 className='mt-4 font-display text-xl font-semibold text-ink'>
                    Position Closed
                  </h3>
                  <p className='mt-2 text-sm leading-6 text-muted-foreground'>
                    We are no longer accepting applications for{' '}
                    <span className='font-semibold text-ink'>
                      {data?.title || 'this role'}
                    </span>
                    .
                  </p>
                </div>
              ) : hasApplied ? (
                <div className='mx-auto max-w-xl'>
                  <CheckCircle2
                    className='mx-auto h-10 w-10 text-brand'
                    aria-hidden
                  />
                  <h3 className='mt-4 font-display text-xl font-semibold text-ink'>
                    Application Submitted
                  </h3>
                  <p className='mt-2 text-sm leading-6 text-muted-foreground'>
                    You have already submitted an application for{' '}
                    <span className='font-semibold text-ink'>
                      {data?.title || 'this role'}
                    </span>
                    .
                  </p>
                </div>
              ) : user ? (
                <div className='mx-auto max-w-xl'>
                  <div className='mx-auto grid h-12 w-12 place-items-center rounded-xl border border-line bg-card'>
                    <Briefcase className='h-6 w-6 text-brand' aria-hidden />
                  </div>
                  <h3 className='mt-4 font-display text-xl font-semibold text-ink'>
                    Ready to join our team?
                  </h3>
                  <p className='mx-auto mt-2 max-w-md text-sm leading-6 text-muted-foreground'>
                    If you think you’re a good fit for this position, we’d love
                    to hear from you.
                  </p>
                  <button
                    type='button'
                    onClick={() => setApplyModalOpen(true)}
                    className='btn btn-primary mt-5'
                  >
                    Submit Application
                  </button>
                </div>
              ) : (
                <div className='mx-auto max-w-xl'>
                  <CheckCircle2
                    className='mx-auto h-10 w-10 text-brand'
                    aria-hidden
                  />
                  <h3 className='mt-4 font-display text-xl font-semibold text-ink'>
                    Sign in to Apply
                  </h3>
                  <p className='mt-2 text-sm leading-6 text-muted-foreground'>
                    Please login or create an account to submit your application
                    for{' '}
                    <span className='font-semibold text-ink'>
                      {data?.title || 'this role'}
                    </span>
                    .
                  </p>
                  <div className='mt-5 flex flex-wrap justify-center gap-2.5'>
                    <Link href='/sign-in' className='btn btn-outline'>
                      Login
                    </Link>
                    <Link href='/sign-in' className='btn btn-primary'>
                      Sign Up
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </DetailSection>

          <div className='space-y-4 xl:hidden'>{aside}</div>
        </DetailColumns>
      </DetailContainer>

      <ApplyCareerModal
        isOpen={applyModalOpen}
        onClose={() => setApplyModalOpen(false)}
        careerId={data.id}
        careerTitle={data.title}
      />

      <ShareSection title={data?.title} type='career' />
    </DetailPage>
  )
}

export default CareerContent
