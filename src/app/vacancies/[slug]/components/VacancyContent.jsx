'use client'

import { Building2, CalendarDays, Briefcase, MapPin } from 'lucide-react'
import HTMLRenderer from '@/ui/HTMLRenderer'
import {
  DetailChip,
  DetailContainer,
  DetailHero,
  DetailPage,
  DetailSection
} from '@/ui/organisms/detail'

const VacancyContent = ({ vacancy }) => {
  if (!vacancy) return null

  const posted = vacancy.createdAt
    ? new Date(vacancy.createdAt).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      })
    : 'N/A'

  const facts = [
    { label: 'Posted', value: posted, icon: CalendarDays },
    {
      label: 'Type',
      value: vacancy.type || 'Full Time',
      icon: Briefcase
    },
    {
      label: 'Location',
      value: vacancy.location || 'On Site',
      icon: MapPin
    },
    vacancy.associated_organization_name
      ? {
          label: 'Organization',
          value: vacancy.associated_organization_name,
          icon: Building2
        }
      : null
  ].filter(Boolean)

  return (
    <DetailPage>
      <DetailHero
        backHref='/vacancies'
        backLabel='Back to Vacancies'
        eyebrow='Vacancy'
        image={vacancy.featuredImage}
        imageAlt={`${vacancy.title || 'Vacancy'} cover`}
        name={vacancy.title || 'Vacancy'}
        badges={
          vacancy.associated_organization_name ? (
            <DetailChip tone='brand'>
              <Building2 className='h-3.5 w-3.5' aria-hidden />
              {vacancy.associated_organization_name}
            </DetailChip>
          ) : null
        }
        facts={facts}
      />

      <DetailContainer className='pb-16 pt-2 md:pt-4'>
        <DetailSection eyebrow='Opportunity' title='About this role'>
          {vacancy.description ? (
            <div className='mb-6 border-b border-line pb-6'>
              <HTMLRenderer
                html={vacancy.description}
                className='whitespace-pre-wrap'
              />
            </div>
          ) : null}
          <HTMLRenderer html={vacancy.content} />
        </DetailSection>
      </DetailContainer>
    </DetailPage>
  )
}

export default VacancyContent
