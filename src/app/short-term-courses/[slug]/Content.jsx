'use client'

import React from 'react'
import { useRouter } from 'next/navigation'
import {
  ArrowRight,
  Award,
  Building2,
  Calendar,
  CheckCircle,
  Clock,
  Crown,
  Lock,
  MapPin,
  Users
} from 'lucide-react'
import { formatDate } from '@/utils/date.util'
import { Button } from '@/ui/shadcn/button'
import HTMLRenderer from '@/ui/HTMLRenderer'
import {
  DetailChip,
  DetailColumns,
  DetailHero,
  DetailPage,
  DetailSection,
  DetailSideCard
} from '@/ui/organisms/detail'

const ShortTermCourseContent = ({ course, error }) => {
  const router = useRouter()
  const isLocked =
    course?.is_premium && (course?.is_locked || course?.has_access === false)

  if (error || !course) {
    return (
      <DetailPage>
        <div className='u-container flex min-h-[50vh] w-full items-center justify-center py-16'>
          <div className='max-w-md text-center'>
            <div className='mx-auto mb-4 grid h-16 w-16 place-items-center rounded-2xl bg-sand text-muted-foreground'>
              <Award className='h-8 w-8' aria-hidden />
            </div>
            <h2 className='font-display text-2xl font-semibold text-ink'>
              Course not found
            </h2>
            <p className='mt-2 text-sm leading-6 text-muted-foreground'>
              {error || 'The course you are looking for does not exist.'}
            </p>
            <Button
              onClick={() => router.push('/short-term-courses')}
              className='btn btn-primary mt-6 min-h-11 px-5'
            >
              Back to courses
            </Button>
          </div>
        </div>
      </DetailPage>
    )
  }

  const badges = (
    <>
      <DetailChip tone='brand'>
        {course.course_type || 'Skill certification'}
      </DetailChip>
      {course.is_featured ? (
        <DetailChip tone='accent'>Featured</DetailChip>
      ) : null}
      {course.is_premium ? (
        <DetailChip tone='neutral'>
          <span className='inline-flex items-center gap-1'>
            <Crown className='h-3 w-3' aria-hidden />
            Premium
          </span>
        </DetailChip>
      ) : null}
    </>
  )

  const facts = [
    course.duration && {
      label: 'Duration',
      value: course.duration,
      icon: Clock
    },
    course.class_time && {
      label: 'Class time',
      value: course.class_time,
      icon: Clock
    },
    course.start_date && {
      label: 'Starts from',
      value: formatDate(course.start_date),
      icon: Calendar
    },
    course.location && {
      label: 'Location',
      value: course.location,
      icon: MapPin
    }
  ].filter(Boolean)

  return (
    <DetailPage>
      <DetailHero
        backHref='/short-term-courses'
        backLabel='Skill courses'
        eyebrow='Short-term course'
        image={course.thumbnail_image || '/images/degreeHero.webp'}
        imageAlt={course.title || 'Course'}
        name={course.title}
        badges={badges}
        facts={facts}
        actions={
          course.price ? (
            <div className='inline-flex min-h-11 items-center rounded-xl border border-line bg-sand px-4 text-sm font-semibold text-ink'>
              Rs. {parseFloat(course.price).toLocaleString()}
            </div>
          ) : (
            <div className='inline-flex min-h-11 items-center rounded-xl border border-brand/20 bg-brand/5 px-4 text-sm font-semibold text-brand'>
              Free
            </div>
          )
        }
      >
        {course.institution_name ? (
          <div className='mt-5 inline-flex items-center gap-2 rounded-xl border border-line bg-background px-3 py-2 text-sm font-semibold text-ink'>
            <Building2 className='h-4 w-4 text-brand' aria-hidden />
            <span>{course.institution_name}</span>
            <CheckCircle className='h-4 w-4 text-brand' aria-hidden />
          </div>
        ) : null}
      </DetailHero>

      <div className='u-container w-full pb-16 pt-2 md:pt-4'>
        <DetailColumns
          aside={
            <DetailSideCard title='Course logistics' eyebrow='At a glance'>
              <dl className='space-y-4 text-sm'>
                <div className='border-b border-line/70 pb-4'>
                  <dt className='text-[11px] font-semibold uppercase tracking-[0.1em] text-muted-foreground'>
                    Investment
                  </dt>
                  <dd className='mt-1 font-display text-2xl font-semibold text-brand'>
                    {course.price
                      ? `Rs. ${parseFloat(course.price).toLocaleString()}`
                      : 'Free'}
                  </dd>
                  {course.is_premium ? (
                    <p className='mt-2 inline-flex items-center gap-1 text-xs font-semibold text-brand'>
                      <Crown className='h-3.5 w-3.5' aria-hidden />
                      Premium - Verified members only
                    </p>
                  ) : null}
                </div>
                {course.duration ? (
                  <div className='flex items-start justify-between gap-4'>
                    <dt className='flex items-center gap-2 text-muted-foreground'>
                      <Clock className='h-4 w-4 text-brand' aria-hidden />
                      Duration
                    </dt>
                    <dd className='text-right font-semibold text-ink'>
                      {course.duration}
                    </dd>
                  </div>
                ) : null}
                {course.class_time ? (
                  <div className='flex items-start justify-between gap-4'>
                    <dt className='flex items-center gap-2 text-muted-foreground'>
                      <Clock className='h-4 w-4 text-brand' aria-hidden />
                      Time
                    </dt>
                    <dd className='text-right font-semibold text-ink'>
                      {course.class_time}
                    </dd>
                  </div>
                ) : null}
                {course.start_date ? (
                  <div className='flex items-start justify-between gap-4'>
                    <dt className='flex items-center gap-2 text-muted-foreground'>
                      <Calendar className='h-4 w-4 text-brand' aria-hidden />
                      Starts from
                    </dt>
                    <dd className='text-right font-semibold text-ink'>
                      {formatDate(course.start_date)}
                    </dd>
                  </div>
                ) : null}
                {course.location ? (
                  <div className='flex items-start justify-between gap-4'>
                    <dt className='flex items-center gap-2 text-muted-foreground'>
                      <MapPin className='h-4 w-4 text-brand' aria-hidden />
                      Location
                    </dt>
                    <dd className='text-right font-semibold text-ink'>
                      {course.location}
                    </dd>
                  </div>
                ) : null}
                {course.seats_available ? (
                  <div className='flex items-start justify-between gap-4'>
                    <dt className='flex items-center gap-2 text-muted-foreground'>
                      <Users className='h-4 w-4 text-brand' aria-hidden />
                      Availability
                    </dt>
                    <dd className='text-right font-semibold text-ink'>
                      {course.seats_available} seats available
                    </dd>
                  </div>
                ) : null}
              </dl>
            </DetailSideCard>
          }
        >
          {isLocked ? (
            <div className='rounded-2xl border border-brand/15 bg-brand/5 p-8 text-center sm:p-10'>
              <div className='mx-auto grid h-16 w-16 place-items-center rounded-2xl border border-line bg-card text-brand shadow-card'>
                <Lock className='h-7 w-7' aria-hidden />
              </div>
              <p className='eyebrow mt-6 justify-center'>Premium access</p>
              <h2 className='mt-3 font-display text-2xl font-semibold tracking-[-0.03em] text-ink sm:text-3xl'>
                This is a premium course
              </h2>
              <p className='mx-auto mt-3 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base'>
                This course is only accessible to verified (approved) members.
                Please log in with a verified membership account to view the
                full course details.
              </p>
              <div className='mt-6 flex flex-wrap items-center justify-center gap-3'>
                <Button
                  onClick={() => router.push('/membership')}
                  className='btn btn-primary min-h-11 px-5'
                >
                  Become a verified member
                  <ArrowRight className='h-4 w-4' aria-hidden />
                </Button>
                <Button
                  variant='outline'
                  onClick={() => router.push('/login')}
                  className='btn btn-outline min-h-11 px-5'
                >
                  Login
                </Button>
              </div>
            </div>
          ) : (
            <>
              {course.description ? (
                <DetailSection
                  id='about'
                  eyebrow='Overview'
                  title='About this course'
                >
                  <p className='whitespace-pre-line text-base leading-7 text-muted-foreground'>
                    {course.description}
                  </p>
                </DetailSection>
              ) : null}

              {course.content ? (
                <DetailSection
                  id='curriculum'
                  eyebrow='What you will learn'
                  title='Curriculum & requirements'
                >
                  <HTMLRenderer html={course.content} />
                </DetailSection>
              ) : null}
            </>
          )}
        </DetailColumns>
      </div>
    </DetailPage>
  )
}

export default ShortTermCourseContent
