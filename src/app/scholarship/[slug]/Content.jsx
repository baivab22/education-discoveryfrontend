'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Award, CalendarDays } from 'lucide-react'
import HTMLRenderer from '@/ui/HTMLRenderer'
import EmptyState from '@/ui/shadcn/EmptyState'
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

const ScholarshipContent = ({ scholarship, error }) => {
  const router = useRouter()

  if (error || !scholarship) {
    return (
      <DetailPage>
        <DetailContainer className='flex min-h-[70vh] items-center justify-center py-12'>
          <EmptyState
            icon={Award}
            title='Scholarship Not Found'
            description={
              error || 'The scholarship you are looking for does not exist.'
            }
            action={{
              label: 'Back to Scholarships',
              onClick: () => router.push('/scholarship')
            }}
          />
        </DetailContainer>
      </DetailPage>
    )
  }

  const categoryTitle = scholarship.scholarshipCategory?.title
  const amount = scholarship.amount
    ? Number.isNaN(parseFloat(scholarship.amount))
      ? scholarship.amount
      : `Rs. ${parseFloat(scholarship.amount).toLocaleString()}`
    : null
  const isDeadlinePassed = Boolean(
    scholarship.applicationDeadline &&
    new Date() > new Date(scholarship.applicationDeadline)
  )
  const applyHref = `/scholarship/apply/${scholarship.slug || scholarship.id}`

  const facts = [
    amount && {
      label: 'Award amount',
      value: amount,
      icon: Award
    },
    scholarship.applicationDeadline && {
      label: 'Application deadline',
      value: formatDate(scholarship.applicationDeadline),
      icon: CalendarDays
    }
  ].filter(Boolean)

  const sections = [
    scholarship.description && { id: 'about', label: 'About' },
    scholarship.contactInfo && { id: 'contact', label: 'Contact' }
  ].filter(Boolean)

  const aside = (
    <DetailSideCard title='Application' eyebrow='Take action'>
      <div className='space-y-4'>
        {amount ? (
          <div>
            <p className='text-xs font-semibold uppercase tracking-[0.1em] text-muted-foreground'>
              Award amount
            </p>
            <p className='mt-1 font-display text-2xl font-semibold text-brand'>
              {amount}
            </p>
          </div>
        ) : null}
        {scholarship.applicationDeadline ? (
          <div>
            <p className='flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-muted-foreground'>
              <CalendarDays className='h-3.5 w-3.5 text-brand' aria-hidden />
              Application deadline
            </p>
            <p className='mt-1 text-sm font-semibold text-ink'>
              {formatDate(scholarship.applicationDeadline)}
            </p>
          </div>
        ) : null}
        {isDeadlinePassed ? (
          <button type='button' disabled className='btn btn-outline w-full'>
            Deadline Passed
          </button>
        ) : (
          <Link href={applyHref} className='btn btn-primary w-full'>
            Apply Now
          </Link>
        )}
      </div>
    </DetailSideCard>
  )

  return (
    <DetailPage>
      <DetailHero
        backHref='/scholarship'
        backLabel='Back to Scholarships'
        eyebrow='Scholarship'
        image={scholarship.image}
        name={scholarship.name}
        badges={
          categoryTitle ? (
            <DetailChip tone='brand'>{categoryTitle}</DetailChip>
          ) : null
        }
        facts={facts}
      />

      <DetailContainer className='space-y-5 pb-16 pt-2 md:space-y-6 md:pt-4'>
        {sections.length > 1 ? <DetailSubNav items={sections} /> : null}

        <DetailColumns aside={aside}>
          {scholarship.description ? (
            <DetailSection
              id='about'
              eyebrow='Overview'
              title='About Scholarship'
            >
              <HTMLRenderer html={scholarship.description} />
            </DetailSection>
          ) : null}

          {scholarship.contactInfo ? (
            <DetailSection
              id='contact'
              eyebrow='Get in touch'
              title='Contact Information'
            >
              <HTMLRenderer html={scholarship.contactInfo} />
            </DetailSection>
          ) : null}

          <div className='space-y-4 xl:hidden'>{aside}</div>
        </DetailColumns>
      </DetailContainer>

      <ShareSection title={scholarship.name} type='scholarship' />
    </DetailPage>
  )
}

export default ScholarshipContent
