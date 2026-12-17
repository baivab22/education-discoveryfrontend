'use client'

import { useEffect, useState } from 'react'
import { BookOpen, Clock, GraduationCap, Hash } from 'lucide-react'
import { getCourseBySlug } from '../../actions'
import { PageSkeleton } from '../../../../ui/shadcn/PageSkeleton'
import HTMLRenderer from '@/ui/HTMLRenderer'
import EmptyState from '@/ui/shadcn/EmptyState'
import {
  DetailChip,
  DetailColumns,
  DetailHero,
  DetailPage,
  DetailSection,
  DetailSideCard
} from '@/ui/organisms/detail'

const SingleSubject = ({ slug }) => {
  const [course, setCourse] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!slug) return

    const fetchCourseDetails = async () => {
      try {
        setLoading(true)
        const courseData = await getCourseBySlug(slug)
        if (courseData) {
          setCourse(courseData)
        } else {
          setError('No data found')
        }
      } catch (err) {
        console.error('Error fetching course details:', err)
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchCourseDetails()
  }, [slug])

  let syllabusArray = []
  if (course?.syllabus) {
    try {
      const parsed = JSON.parse(course.syllabus)
      syllabusArray = Array.isArray(parsed) ? parsed : []
    } catch {
      syllabusArray = String(course.syllabus)
        .split('\n')
        .map((item) => item.trim())
        .filter(Boolean)
    }
  }

  if (loading) {
    return <PageSkeleton />
  }

  if (error || !course) {
    return (
      <DetailPage>
        <div className='u-container w-full py-16 md:py-24'>
          <EmptyState
            icon={BookOpen}
            title='Course not found'
            description={
              error || "We couldn't find the course you're looking for."
            }
            action={{
              label: 'Browse Degrees',
              onClick: () => (window.location.href = '/degree')
            }}
          />
        </div>
      </DetailPage>
    )
  }

  const facts = [
    course?.credits && {
      label: 'Credits',
      value: String(course.credits),
      icon: Hash
    },
    course?.duration && {
      label: 'Duration',
      value: String(course.duration),
      icon: Clock
    },
    course?.coursefaculty?.title && {
      label: 'Faculty',
      value: course.coursefaculty.title,
      icon: GraduationCap
    }
  ].filter(Boolean)

  return (
    <DetailPage>
      <DetailHero
        backHref='/degree'
        backLabel='Degrees'
        eyebrow='Course subject'
        image='/images/degreeHero.webp'
        imageAlt={course?.title || 'Course subject'}
        name={course?.title}
        badges={
          course?.code ? (
            <DetailChip tone='brand'>{course.code}</DetailChip>
          ) : null
        }
        facts={facts}
      />

      <div className='u-container w-full pb-16 pt-2 md:pt-4'>
        <DetailColumns
          aside={
            <DetailSideCard title='Subject details' eyebrow='At a glance'>
              <dl className='space-y-3 text-sm'>
                <div className='flex items-start justify-between gap-4'>
                  <dt className='text-muted-foreground'>Code</dt>
                  <dd className='font-semibold text-ink'>
                    {course?.code || 'N/A'}
                  </dd>
                </div>
                <div className='flex items-start justify-between gap-4'>
                  <dt className='text-muted-foreground'>Credits</dt>
                  <dd className='font-semibold text-ink'>
                    {course?.credits || 'N/A'}
                  </dd>
                </div>
                <div className='flex items-start justify-between gap-4'>
                  <dt className='text-muted-foreground'>Duration</dt>
                  <dd className='font-semibold text-ink'>
                    {course?.duration || 'N/A'}
                  </dd>
                </div>
                <div className='flex items-start justify-between gap-4'>
                  <dt className='text-muted-foreground'>Faculty</dt>
                  <dd className='text-right font-semibold text-ink'>
                    {course?.coursefaculty?.title || 'N/A'}
                  </dd>
                </div>
              </dl>
            </DetailSideCard>
          }
        >
          {course?.description ? (
            <DetailSection
              id='description'
              eyebrow='Overview'
              title='Description'
            >
              <HTMLRenderer html={course.description} />
            </DetailSection>
          ) : null}

          {syllabusArray.length > 0 ? (
            <DetailSection id='syllabus' eyebrow='Structure' title='Syllabus'>
              <ul className='space-y-3'>
                {syllabusArray.map((item, index) => (
                  <li
                    key={`${index}-${String(item).slice(0, 24)}`}
                    className='flex items-start gap-3 rounded-xl border border-line bg-background px-4 py-3 text-sm leading-6 text-muted-foreground'
                  >
                    <span className='mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand/10 text-[11px] font-semibold text-brand'>
                      {index + 1}
                    </span>
                    <span>{String(item)}</span>
                  </li>
                ))}
              </ul>
            </DetailSection>
          ) : null}
        </DetailColumns>
      </div>
    </DetailPage>
  )
}

export default SingleSubject
