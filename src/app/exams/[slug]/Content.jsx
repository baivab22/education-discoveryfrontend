'use client'

import Link from 'next/link'
import { BookOpen, CalendarDays, ExternalLink, FileText } from 'lucide-react'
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

const InfoRow = ({ label, value }) =>
  value ? (
    <div className='flex items-start justify-between gap-4 border-b border-line py-2.5 last:border-0'>
      <span className='text-sm font-medium text-muted-foreground'>{label}</span>
      <span className='break-words text-right text-sm font-semibold text-ink'>
        {value}
      </span>
    </div>
  ) : null

export default function ExamDetailContent({ exam: initialExam }) {
  // Flattening similar to dashboard logic to handle data consistently
  const examDetail = initialExam.exam_details?.[0] || {}
  const appDetail = initialExam.application_details?.[0] || {}

  const exam = {
    ...initialExam,
    exam_type: initialExam.exam_type || examDetail.exam_type || 'Written',
    question_type:
      initialExam.question_type || examDetail.question_type || 'MCQ',
    duration: initialExam.duration || examDetail.duration || '',
    full_marks: initialExam.full_marks || examDetail.full_marks || '',
    pass_marks: initialExam.pass_marks || examDetail.pass_marks || '',
    questions_count:
      initialExam.questions_count ||
      initialExam.number_of_question ||
      examDetail.number_of_question ||
      '',
    normal_fee: initialExam.normal_fee || appDetail.normal_fee || '',
    late_fee: initialExam.late_fee || appDetail.late_fee || '',
    opening_date: initialExam.opening_date || appDetail.opening_date || null,
    closing_date: initialExam.closing_date || appDetail.closing_date || null,
    exam_date: initialExam.exam_date || appDetail.exam_date || null
  }

  const rawAffiliations =
    exam.affiliation ||
    exam.universities ||
    (exam.university ? [exam.university] : [])
  const affiliations = Array.isArray(rawAffiliations) ? rawAffiliations : []
  const affiliationNames = affiliations
    .map((item) =>
      typeof item === 'object' ? item.fullname || item.name : item
    )
    .filter(Boolean)
  const pastQuestions = (
    Array.isArray(exam.pastQuestion)
      ? exam.pastQuestion
      : typeof exam.pastQuestion === 'string'
        ? exam.pastQuestion.split(',')
        : []
  ).filter(Boolean)
  const hasStructure = Boolean(
    exam.full_marks || exam.pass_marks || exam.duration || exam.questions_count
  )

  const facts = [
    exam.opening_date && {
      label: 'Application opens',
      value: formatDate(exam.opening_date),
      icon: CalendarDays
    },
    exam.closing_date && {
      label: 'Application closes',
      value: formatDate(exam.closing_date),
      icon: CalendarDays
    },
    exam.exam_date && {
      label: 'Exam date',
      value: formatDate(exam.exam_date),
      icon: BookOpen
    },
    exam.normal_fee && {
      label: 'Normal fee',
      value: `Rs. ${exam.normal_fee}`,
      icon: FileText
    }
  ].filter(Boolean)

  const sections = [
    exam.description && { id: 'overview', label: 'Overview' },
    hasStructure && { id: 'structure', label: 'Structure' },
    exam.syllabus && { id: 'syllabus', label: 'Syllabus' }
  ].filter(Boolean)

  const aside = (
    <>
      <DetailSideCard title='Quick info' eyebrow='At a glance'>
        <InfoRow label='Level' value={exam.level?.title} />
        {affiliationNames.length > 0 ? (
          <InfoRow label='Affiliation' value={affiliationNames.join(', ')} />
        ) : null}
        <InfoRow label='Conducted by' value={exam.conducted_by} />
        <InfoRow label='Faculty' value={exam.faculty?.title} />
        <InfoRow label='Category' value={exam.category?.title} />
        <InfoRow
          label='Posted'
          value={
            exam.createdAt
              ? new Date(exam.createdAt).toLocaleDateString('en-NP', {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric'
                })
              : null
          }
        />
      </DetailSideCard>

      {exam.normal_fee || exam.late_fee ? (
        <DetailSideCard title='Registration fees' eyebrow='Application'>
          <InfoRow
            label='Normal fee'
            value={exam.normal_fee ? `Rs. ${exam.normal_fee}` : null}
          />
          <InfoRow
            label='Late fee'
            value={exam.late_fee ? `Rs. ${exam.late_fee}` : null}
          />
        </DetailSideCard>
      ) : null}

      {pastQuestions.length > 0 ? (
        <DetailSideCard title='Past questions' eyebrow='Practice'>
          <div className='space-y-2.5'>
            {pastQuestions.map((link, index) => (
              <a
                key={index}
                href={link}
                target='_blank'
                rel='noopener noreferrer'
                className='btn btn-outline w-full justify-start px-3 text-sm'
              >
                <FileText className='h-4 w-4 shrink-0 text-brand' aria-hidden />
                <span className='min-w-0 flex-1 truncate'>
                  Document {index + 1}
                </span>
                <DetailChip tone='neutral'>
                  {String(link).toLowerCase().includes('.pdf') ? 'PDF' : 'DOC'}
                </DetailChip>
                <ExternalLink
                  className='h-3.5 w-3.5 shrink-0 text-muted-foreground'
                  aria-hidden
                />
              </a>
            ))}
          </div>
        </DetailSideCard>
      ) : null}
    </>
  )

  return (
    <DetailPage>
      <DetailHero
        backHref='/exams'
        backLabel='Back to Exams'
        eyebrow='Exam details'
        name={exam.title}
        badges={
          <>
            <DetailChip tone='brand'>{exam.exam_type} mode</DetailChip>
            <DetailChip tone='neutral'>{exam.question_type}</DetailChip>
            {affiliationNames[0] ? (
              <DetailChip tone='neutral'>{affiliationNames[0]}</DetailChip>
            ) : null}
          </>
        }
        facts={facts}
      >
        {facts.length === 0 ? (
          <div className='mx-3 mt-5 rounded-xl border border-dashed border-line bg-sand px-4 py-3 text-sm font-medium text-muted-foreground sm:mx-6 lg:mx-8'>
            Important dates and fees to be announced.
          </div>
        ) : null}
      </DetailHero>

      <DetailContainer className='space-y-5 pb-16 pt-2 md:space-y-6 md:pt-4'>
        {sections.length > 1 ? <DetailSubNav items={sections} /> : null}

        <DetailColumns aside={aside}>
          {exam.description ? (
            <DetailSection
              id='overview'
              eyebrow='About'
              title='About this Exam'
            >
              <HTMLRenderer html={exam.description} />
            </DetailSection>
          ) : null}

          {hasStructure ? (
            <DetailSection
              id='structure'
              eyebrow='Format'
              title='Exam Structure'
            >
              <div className='rounded-xl border border-line bg-sand p-4'>
                {exam.exam_type ? (
                  <DetailChip tone='brand' className='mb-3'>
                    {exam.exam_type} mode
                  </DetailChip>
                ) : null}
                <div>
                  <InfoRow label='Full marks' value={exam.full_marks} />
                  <InfoRow label='Pass marks' value={exam.pass_marks} />
                  <InfoRow
                    label='Number of questions'
                    value={exam.questions_count}
                  />
                  <InfoRow label='Question type' value={exam.question_type} />
                  <InfoRow label='Duration' value={exam.duration} />
                </div>
              </div>
            </DetailSection>
          ) : null}

          {exam.syllabus ? (
            <DetailSection id='syllabus' eyebrow='Curriculum' title='Syllabus'>
              <HTMLRenderer html={exam.syllabus} />
            </DetailSection>
          ) : null}

          <div className='space-y-4 xl:hidden'>{aside}</div>
        </DetailColumns>
      </DetailContainer>

      <ShareSection title={exam.title} type='exam' />
    </DetailPage>
  )
}
