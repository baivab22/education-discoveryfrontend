'use client'

import React, { useMemo } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Briefcase,
  Building2,
  Clock,
  DollarSign,
  FileText,
  GraduationCap,
  Info,
  ListOrdered,
  Target
} from 'lucide-react'

import Footer from '../../../components/Frontpage/Footer'
import Header from '../../../components/Frontpage/Header'
import Navbar from '../../../components/Frontpage/Navbar'
import EmptyState from '@/ui/shadcn/EmptyState'
import HTMLRenderer from '@/ui/HTMLRenderer'
import ShareSection from '@/ui/organisms/common/ShareSection'
import {
  DetailChip,
  DetailColumns,
  DetailHero,
  DetailPage,
  DetailSection,
  DetailSideCard,
  DetailSubNav,
  RelatedBand
} from '@/ui/organisms/detail'

const ProgramContent = ({ program, error }) => {
  const router = useRouter()

  const groupedSyllabus = useMemo(() => {
    if (!program?.syllabus || !Array.isArray(program.syllabus)) return null
    return program.syllabus.reduce((acc, item) => {
      const year = item.year
      const semester = item.semester
      if (!acc[year]) acc[year] = {}
      if (semester === 0) {
        if (!acc[year].yearly) acc[year].yearly = []
        acc[year].yearly.push(item)
      } else {
        if (!acc[year][semester]) acc[year][semester] = []
        acc[year][semester].push(item)
      }
      return acc
    }, {})
  }, [program?.syllabus])

  if (error || !program) {
    return (
      <>
        <Header />
        <Navbar />
        <DetailPage>
          <div className='u-container w-full py-16 md:py-24'>
            <EmptyState
              icon={BookOpen}
              title='Program Not Found'
              description={
                error ||
                "The program you're looking for doesn't exist or was moved."
              }
              action={{
                label: 'Browse Programs',
                onClick: () => (window.location.href = '/programs')
              }}
            />
          </div>
        </DetailPage>
        <Footer />
      </>
    )
  }

  const badges = (
    <>
      {program.code ? (
        <DetailChip tone='brand'>{program.code}</DetailChip>
      ) : null}
      {(program.degrees || []).map((deg) => (
        <DetailChip key={deg.id} tone='neutral'>
          {deg.short_name || deg.title}
        </DetailChip>
      ))}
      {program.programlevel?.title ? (
        <DetailChip tone='accent'>{program.programlevel.title}</DetailChip>
      ) : null}
    </>
  )

  const facts = [
    program.duration && {
      label: 'Duration',
      value: program.duration,
      icon: Clock
    },
    program.delivery_mode && {
      label: 'Mode',
      value: program.delivery_mode,
      icon: GraduationCap
    },
    program.delivery_type && {
      label: 'Delivery',
      value: program.delivery_type,
      icon: Building2
    },
    program.credits && {
      label: 'Credits',
      value: String(program.credits),
      icon: FileText
    }
  ].filter(Boolean)

  const sections = [
    {
      id: 'outcomes',
      label: 'Outcomes',
      icon: Target,
      title: 'Learning outcomes',
      content: program.learning_outcomes
    },
    {
      id: 'eligibility',
      label: 'Eligibility',
      icon: Info,
      title: 'Eligibility criteria',
      content: program.eligibility_criteria
    },
    {
      id: 'curriculum',
      label: 'Curriculum',
      icon: ListOrdered,
      title: 'Curriculum overview',
      content: program.curriculum
    },
    {
      id: 'careers',
      label: 'Careers',
      icon: Briefcase,
      title: 'Career opportunities',
      content: program.careers
    },
    {
      id: 'fee',
      label: 'Fees',
      icon: DollarSign,
      title: 'Fee structure',
      content: program.fee
    }
  ].filter(
    (section) => section.content && String(section.content).trim() !== ''
  )

  const hasSyllabus = groupedSyllabus && Object.keys(groupedSyllabus).length > 0
  const navItems = [
    ...sections.map((s) => ({ id: s.id, label: s.label })),
    ...(hasSyllabus ? [{ id: 'syllabus', label: 'Syllabus' }] : [])
  ]

  const colleges = Array.isArray(program.colleges) ? program.colleges : []

  const aside = (
    <>
      {colleges.length > 0 ? (
        <DetailSideCard title='Associated colleges' eyebrow='Where to study'>
          <div className='space-y-2'>
            {colleges.map((college) => (
              <div key={college.id || college.slug || college.name}>
                {college.slug ? (
                  <Link
                    href={`/colleges/${encodeURIComponent(college.slug)}`}
                    className='group flex items-center justify-between gap-3 rounded-xl border border-line bg-background px-3 py-3 text-sm font-semibold text-ink transition-all hover:border-brand/30 hover:bg-sand hover:text-brand'
                  >
                    <span className='min-w-0 truncate'>{college.name}</span>
                    <ArrowUpRight
                      className='h-4 w-4 shrink-0 text-muted-foreground transition-colors group-hover:text-brand'
                      aria-hidden
                    />
                  </Link>
                ) : (
                  <div className='rounded-xl border border-line bg-background px-3 py-3 text-sm font-semibold text-ink'>
                    {college.name}
                  </div>
                )}
              </div>
            ))}
          </div>
        </DetailSideCard>
      ) : null}

      <DetailSideCard title='Explore more' eyebrow='Next step'>
        <p className='text-sm leading-6 text-muted-foreground'>
          Compare colleges offering this program and find the right fit for your
          goals.
        </p>
        <Link
          href='/colleges'
          className='btn btn-outline mt-4 min-h-10 w-full px-4 text-sm'
        >
          Browse colleges
          <ArrowRight className='h-4 w-4' aria-hidden />
        </Link>
      </DetailSideCard>
    </>
  )

  return (
    <>
      <Header />
      <Navbar />
      <DetailPage>
        <DetailHero
          backHref='/programs'
          backLabel='All programs'
          eyebrow='Program profile'
          image='/images/degreeHero.webp'
          imageAlt={`${program.title} program`}
          name={program.title}
          badges={badges}
          facts={facts}
          actions={
            colleges.length > 0 ? (
              <Link
                href={`/colleges/${encodeURIComponent(colleges[0].slug || '')}`}
                className='btn btn-primary min-h-11 px-5'
              >
                View a college
                <ArrowUpRight className='h-4 w-4' aria-hidden />
              </Link>
            ) : null
          }
        />

        <div className='u-container w-full pb-16 pt-2 md:pt-4'>
          {navItems.length > 1 ? <DetailSubNav items={navItems} /> : null}

          <DetailColumns aside={aside}>
            {sections.map((section) => (
              <DetailSection
                key={section.id}
                id={section.id}
                eyebrow='Program details'
                title={section.title}
              >
                <HTMLRenderer html={section.content} />
              </DetailSection>
            ))}

            {hasSyllabus ? (
              <DetailSection
                id='syllabus'
                eyebrow='Academic structure'
                title='Syllabus structure'
              >
                <div className='space-y-10'>
                  {Object.entries(groupedSyllabus)
                    .sort(([a], [b]) => Number(a) - Number(b))
                    .map(([year, semesters]) => (
                      <div
                        key={year}
                        className='relative border-l-2 border-line pl-6 last:pb-0'
                      >
                        <div className='absolute -left-[9px] top-0 h-4 w-4 rounded-full border-4 border-card bg-brand shadow-sm' />
                        <h3 className='font-display text-lg font-semibold text-ink'>
                          Year {year}
                        </h3>

                        <div className='mt-5 grid grid-cols-1 gap-6 md:grid-cols-2'>
                          {semesters.yearly ? (
                            <div className='col-span-full'>
                              <h4 className='mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground'>
                                Yearly courses
                              </h4>
                              <div className='space-y-2'>
                                {semesters.yearly.map((item) => (
                                  <div
                                    key={item.id}
                                    className='flex items-center justify-between gap-3 rounded-xl border border-line bg-background px-4 py-3'
                                  >
                                    <span className='text-sm font-medium text-ink'>
                                      {item.programCourse?.title ?? '—'}
                                    </span>
                                    {item.is_elective ? (
                                      <span className='shrink-0 rounded-full bg-accent/15 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-accent-foreground'>
                                        Elective
                                      </span>
                                    ) : null}
                                  </div>
                                ))}
                              </div>
                            </div>
                          ) : null}

                          {Object.entries(semesters)
                            .filter(([k]) => k !== 'yearly')
                            .sort(([a], [b]) => Number(a) - Number(b))
                            .map(([semester, items]) => (
                              <div key={semester} className='space-y-3'>
                                <h4 className='text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground'>
                                  Semester {semester}
                                </h4>
                                <div className='space-y-2'>
                                  {items.map((item) => (
                                    <div
                                      key={item.id}
                                      className='flex items-center justify-between gap-3 rounded-xl border border-line bg-background px-4 py-3'
                                    >
                                      <span className='text-sm font-medium text-ink'>
                                        {item.programCourse?.title ?? '—'}
                                      </span>
                                      {item.is_elective ? (
                                        <span className='shrink-0 rounded-full bg-accent/15 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-accent-foreground'>
                                          Elective
                                        </span>
                                      ) : null}
                                    </div>
                                  ))}
                                </div>
                              </div>
                            ))}
                        </div>
                      </div>
                    ))}
                </div>
              </DetailSection>
            ) : null}

            {aside ? <div className='space-y-4 xl:hidden'>{aside}</div> : null}
          </DetailColumns>
        </div>

        <RelatedBand
          eyebrow='Keep exploring'
          title='Find the right college for this program.'
          description='Browse colleges, compare options, and take the next step with confidence.'
          actions={
            <Link href='/colleges' className='btn btn-primary min-h-11 px-5'>
              Browse colleges
              <ArrowRight className='h-4 w-4' aria-hidden />
            </Link>
          }
        >
          <div className='grid gap-4 sm:grid-cols-3'>
            {[
              {
                title: 'Compare colleges',
                text: 'See how colleges stack up side by side.',
                href: '/colleges/compare'
              },
              {
                title: 'Explore degrees',
                text: 'Understand the degree path behind this program.',
                href: '/degree'
              },
              {
                title: 'Browse programs',
                text: 'Discover more programs across disciplines.',
                href: '/programs'
              }
            ].map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className='group rounded-2xl border border-line bg-card p-5 transition-all hover:-translate-y-0.5 hover:border-brand/25 hover:shadow-card'
              >
                <p className='font-display text-lg font-semibold text-ink group-hover:text-brand'>
                  {item.title}
                </p>
                <p className='mt-2 text-sm leading-6 text-muted-foreground'>
                  {item.text}
                </p>
              </Link>
            ))}
          </div>
        </RelatedBand>

        <div className='u-container w-full pb-6'>
          <ShareSection title={program.title} type='program' />
        </div>
      </DetailPage>
      <Footer />
    </>
  )
}

export default ProgramContent
