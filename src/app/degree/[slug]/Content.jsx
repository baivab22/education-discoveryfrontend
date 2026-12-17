'use client'

import { useMemo } from 'react'
import Link from 'next/link'
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Building2,
  GraduationCap
} from 'lucide-react'
import EmptyState from '@/ui/shadcn/EmptyState'
import OfferedColleges from './components/OfferedColleges'
import RelatedCourses from './components/RelatedCourses'
import Syllabus from './components/syllabus'
import ImageSection from './components/upperSection'
import ShareSection from '@/ui/organisms/common/ShareSection'
import HTMLRenderer from '@/ui/HTMLRenderer'
import {
  DetailChip,
  DetailColumns,
  DetailHero,
  DetailPage,
  DetailSection,
  DetailSideCard,
  RelatedBand
} from '@/ui/organisms/detail'

const ProgramCard = ({ program }) => {
  if (!program?.slug) {
    return (
      <div className='flex h-full flex-col rounded-2xl border border-line bg-sand/40 p-5 opacity-70'>
        <div className='mb-4 grid h-10 w-10 place-items-center rounded-xl bg-card text-muted-foreground'>
          <GraduationCap className='h-5 w-5' aria-hidden />
        </div>
        <h3 className='font-display text-base font-semibold text-muted-foreground line-clamp-2'>
          {program?.title}
        </h3>
        <p className='mt-2 text-xs italic text-muted-foreground'>Coming soon</p>
      </div>
    )
  }

  const universityName = program.university_programs?.[0]?.university?.fullname
  const detailHref = `/programs/${program.slug}`

  return (
    <Link
      href={detailHref}
      className='group flex h-full flex-col rounded-2xl border border-line bg-card p-5 transition-all hover:-translate-y-0.5 hover:border-brand/25 hover:shadow-card'
    >
      <div className='mb-4 flex items-start gap-3'>
        <div className='grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand/10 text-brand transition-colors group-hover:bg-brand group-hover:text-white'>
          <GraduationCap className='h-5 w-5' aria-hidden />
        </div>
        {universityName ? (
          <p className='pt-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-brand line-clamp-2'>
            {universityName}
          </p>
        ) : null}
      </div>

      <h3 className='font-display text-base font-semibold leading-6 text-ink transition-colors group-hover:text-brand line-clamp-2'>
        {program.title}
      </h3>

      <div className='mt-auto flex items-center justify-between gap-3 border-t border-line/70 pt-4 text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground'>
        <span>{program.duration || 'Full time'}</span>
        <span className='inline-flex items-center gap-1 text-brand'>
          {program.code || 'View'}
          <ArrowUpRight className='h-3.5 w-3.5' aria-hidden />
        </span>
      </div>
    </Link>
  )
}

const DegreeContent = ({ degree, error, slug: _slug }) => {
  const uniqueColleges = useMemo(() => {
    if (degree?.colleges && degree.colleges.length > 0) return degree.colleges
    if (!degree?.programs) return []
    const collegesMap = new Map()
    degree.programs.forEach((program) => {
      program.colleges?.forEach((college) => {
        if (!collegesMap.has(college.id)) {
          collegesMap.set(college.id, college)
        }
      })
    })
    return Array.from(collegesMap.values())
  }, [degree])

  if (error || !degree) {
    return (
      <DetailPage>
        <div className='u-container w-full py-16 md:py-24'>
          <EmptyState
            icon={BookOpen}
            title={
              error === 'Degree not found' || !degree
                ? 'Degree Not Found'
                : 'Something went wrong'
            }
            description={
              error ||
              "We couldn't find the degree you're looking for. It might have been moved or deleted."
            }
            action={{
              label: 'Browse All Degrees',
              onClick: () => (window.location.href = '/degree')
            }}
          />
        </div>
      </DetailPage>
    )
  }

  const isSimpleDegree = degree && degree.short_name != null && !degree.syllabus

  if (isSimpleDegree) {
    const facts = [
      degree.level && {
        label: 'Level',
        value: degree.level,
        icon: GraduationCap
      },
      degree.short_name && {
        label: 'Short name',
        value: degree.short_name,
        icon: BookOpen
      },
      uniqueColleges.length > 0 && {
        label: 'Colleges',
        value: String(uniqueColleges.length),
        icon: Building2
      }
    ].filter(Boolean)

    const aside = (
      <DetailSideCard title='Explore degrees' eyebrow='Next step'>
        <p className='text-sm leading-6 text-muted-foreground'>
          Browse all degree options and find the path that matches your goals.
        </p>
        <Link
          href='/degree'
          className='btn btn-outline mt-4 min-h-10 w-full px-4 text-sm'
        >
          All degrees
          <ArrowRight className='h-4 w-4' aria-hidden />
        </Link>
      </DetailSideCard>
    )

    return (
      <DetailPage>
        <DetailHero
          backHref='/degree'
          backLabel='All degrees'
          eyebrow='Degree profile'
          image={
            degree.cover_image ||
            degree.featured_image ||
            '/images/degreeHero.webp'
          }
          imageAlt={degree.title || 'Degree'}
          name={degree.title}
          badges={
            degree.short_name ? (
              <DetailChip tone='brand'>{degree.short_name}</DetailChip>
            ) : null
          }
          facts={facts}
        />

        <div className='u-container w-full pb-16 pt-2 md:pt-4'>
          <DetailColumns aside={aside}>
            {degree.description ? (
              <DetailSection
                id='overview'
                eyebrow='Overview'
                title='About this degree'
              >
                <p className='text-base leading-7 text-muted-foreground'>
                  {degree.description}
                </p>
              </DetailSection>
            ) : null}

            {degree.content ? (
              <DetailSection
                id='details'
                eyebrow='Details'
                title='Degree details'
              >
                <HTMLRenderer html={degree.content} />
              </DetailSection>
            ) : null}

            {degree.programs && degree.programs.length > 0 ? (
              <DetailSection
                id='programs'
                eyebrow='Study options'
                title='Available programs'
              >
                <div className='grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3'>
                  {degree.programs.map((program) => (
                    <ProgramCard key={program.id} program={program} />
                  ))}
                </div>
              </DetailSection>
            ) : null}

            {aside ? <div className='space-y-4 xl:hidden'>{aside}</div> : null}
          </DetailColumns>
        </div>

        <OfferedColleges colleges={uniqueColleges} />

        <div className='u-container w-full pb-10'>
          <ShareSection title={degree?.title} type='degree' />
        </div>
      </DetailPage>
    )
  }

  return (
    <DetailPage>
      <ImageSection degree={degree} />

      <div className='u-container w-full pb-16 pt-2 md:pt-4'>
        <DetailColumns
          aside={
            <DetailSideCard title='Explore degrees' eyebrow='Next step'>
              <p className='text-sm leading-6 text-muted-foreground'>
                See related degrees and programs to plan your academic path.
              </p>
              <Link
                href='/degree'
                className='btn btn-outline mt-4 min-h-10 w-full px-4 text-sm'
              >
                All degrees
                <ArrowRight className='h-4 w-4' aria-hidden />
              </Link>
            </DetailSideCard>
          }
        >
          {degree.content ? (
            <DetailSection
              id='overview'
              eyebrow='Overview'
              title='About this degree'
            >
              <HTMLRenderer html={degree.content} />
            </DetailSection>
          ) : null}

          <Syllabus degree={degree} />

          {degree.programs && degree.programs.length > 0 ? (
            <DetailSection
              id='programs'
              eyebrow='Study options'
              title='Available programs'
            >
              <div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
                {degree.programs.map((program) => (
                  <ProgramCard key={program.id} program={program} />
                ))}
              </div>
            </DetailSection>
          ) : null}

          <RelatedCourses degree={degree} />
        </DetailColumns>
      </div>

      <OfferedColleges colleges={uniqueColleges} />

      <RelatedBand
        eyebrow='Keep exploring'
        title='Find colleges offering this degree.'
        description='Compare colleges and discover programs that match your ambitions.'
        actions={
          <Link href='/colleges' className='btn btn-primary min-h-11 px-5'>
            Browse colleges
            <ArrowRight className='h-4 w-4' aria-hidden />
          </Link>
        }
      />

      <div className='u-container w-full pb-10'>
        <ShareSection title={degree?.title} type='degree' />
      </div>
    </DetailPage>
  )
}

export default DegreeContent
