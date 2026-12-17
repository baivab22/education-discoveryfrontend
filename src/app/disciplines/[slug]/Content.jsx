'use client'

import Link from 'next/link'
import { BookOpen, GraduationCap, Search } from 'lucide-react'
import HTMLRenderer from '@/ui/HTMLRenderer'
import EmptyState from '@/ui/shadcn/EmptyState'
import ShareSection from '@/ui/organisms/common/ShareSection'
import {
  DetailChip,
  DetailContainer,
  DetailHero,
  DetailPage,
  DetailSection,
  DetailSubNav
} from '@/ui/organisms/detail'
import DegreeCard from '@/ui/molecules/cards/DegreeCard'

const DisciplineContent = ({ discipline, degrees, error }) => {
  if (error || !discipline) {
    return (
      <DetailPage>
        <DetailContainer className='flex min-h-[70vh] items-center justify-center py-12'>
          <EmptyState
            icon={BookOpen}
            title={
              error === 'Failed to fetch discipline'
                ? 'Discipline Not Found'
                : 'Error'
            }
            description={
              error || "We couldn't find the discipline you're looking for."
            }
            action={{
              label: 'Return Home',
              onClick: () => (window.location.href = '/')
            }}
          />
        </DetailContainer>
      </DetailPage>
    )
  }

  const description =
    discipline.description ||
    'Explore various degree programs and career paths within this field of study.'
  const sections = [
    { id: 'about', label: 'About' },
    { id: 'degrees', label: 'Degrees' }
  ]

  return (
    <DetailPage>
      <DetailHero
        backHref='/'
        backLabel='Back to Explore'
        eyebrow='Field of Study'
        image={discipline.featured_image}
        name={discipline.title}
        badges={<DetailChip tone='brand'>Field of Study</DetailChip>}
        facts={[
          {
            label: 'Available programs',
            value: `${degrees.length} ${degrees.length === 1 ? 'degree' : 'degrees'}`,
            icon: GraduationCap
          }
        ]}
      />

      <DetailContainer className='space-y-5 pb-16 pt-2 md:space-y-6 md:pt-4'>
        <DetailSubNav items={sections} />

        <DetailSection
          id='about'
          eyebrow='Overview'
          title={`About ${discipline.title}`}
        >
          <HTMLRenderer html={description} />
        </DetailSection>

        <DetailSection
          id='degrees'
          eyebrow='Explore programs'
          title='Available Degrees'
          action={
            <DetailChip tone='neutral'>
              Showing {degrees.length} Programs
            </DetailChip>
          }
        >
          {degrees.length > 0 ? (
            <div className='grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3'>
              {degrees.map((degree) => (
                <DegreeCard key={degree.id} degree={degree} />
              ))}
            </div>
          ) : (
            <div className='text-center'>
              <EmptyState
                icon={Search}
                title='No Degrees Found'
                description={`We currently don't have any degree programs listed under ${discipline.title}. Please check back later or explore other fields.`}
              />
              <Link href='/' className='btn btn-primary mt-5'>
                Explore Other Fields
              </Link>
            </div>
          )}
        </DetailSection>
      </DetailContainer>

      <ShareSection title={discipline.title} type='discipline' />
    </DetailPage>
  )
}

export default DisciplineContent
