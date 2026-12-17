'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ArrowUpRight, Building2, FileText, GraduationCap } from 'lucide-react'
import HTMLRenderer from '@/ui/HTMLRenderer'
import Footer from '../../../components/Frontpage/Footer'
import Header from '../../../components/Frontpage/Header'
import Navbar from '../../../components/Frontpage/Navbar'
import ShareSection from '@/ui/organisms/common/ShareSection'
import {
  BackLink,
  DetailChip,
  DetailColumns,
  DetailContainer,
  DetailHero,
  DetailPage,
  DetailSection,
  DetailSideCard,
  DetailSubNav
} from '@/ui/organisms/detail'

const requiredDocuments = [
  'Academic Certificates',
  'Citizenship / ID Proof',
  'Passport Size Photos',
  'Migration Certificate'
]

const AdmissionContent = ({ admission }) => {
  const router = useRouter()

  if (!admission) {
    return (
      <DetailPage>
        <Header />
        <Navbar />
        <DetailContainer className='flex min-h-[70vh] flex-col items-center justify-center gap-4 py-12 text-center'>
          <h1 className='font-display text-2xl font-semibold text-ink'>
            Admission Details Not Found
          </h1>
          <BackLink onClick={router.back}>Back to Admissions</BackLink>
        </DetailContainer>
        <Footer />
      </DetailPage>
    )
  }

  const college = admission.collegeAdmissionCollege
  const collegeName = college?.name
  const collegeHref = college?.slug ? `/colleges/${college.slug}` : null
  const programTitle = admission.program?.title || 'Admission Detail'

  const sections = [
    { id: 'overview', label: 'Overview' },
    { id: 'eligibility', label: 'Eligibility' },
    { id: 'process', label: 'Process' }
  ]

  const aside = (
    <>
      <DetailSideCard title='College profile' eyebrow='Explore'>
        <div className='flex items-start gap-3'>
          <div className='grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-line bg-sand'>
            <Building2 className='h-5 w-5 text-brand' aria-hidden />
          </div>
          <div className='min-w-0'>
            <p className='text-xs font-semibold uppercase tracking-[0.1em] text-muted-foreground'>
              College
            </p>
            <p className='mt-1 break-words text-sm font-semibold text-ink'>
              {collegeName || 'Not specified'}
            </p>
          </div>
        </div>
        {collegeHref ? (
          <Link href={collegeHref} className='btn btn-primary mt-4 w-full'>
            View College Profile
            <ArrowUpRight className='h-4 w-4' aria-hidden />
          </Link>
        ) : null}
      </DetailSideCard>

      <DetailSideCard title='Required documents' eyebrow='Checklist'>
        <ul className='space-y-3'>
          {requiredDocuments.map((document) => (
            <li
              key={document}
              className='flex items-start gap-2.5 text-sm text-muted-foreground'
            >
              <FileText
                className='mt-0.5 h-4 w-4 shrink-0 text-brand'
                aria-hidden
              />
              {document}
            </li>
          ))}
        </ul>
      </DetailSideCard>
    </>
  )

  return (
    <DetailPage>
      <Header />
      <Navbar />

      <DetailContainer className='pb-0 pt-4'>
        <BackLink onClick={router.back}>Back to Admissions</BackLink>
      </DetailContainer>

      <DetailHero
        backLabel=''
        eyebrow='Admission details'
        image={college?.featured_img}
        name={programTitle}
        badges={<DetailChip tone='brand'>Admission Open</DetailChip>}
        facts={[
          collegeName && {
            label: 'College',
            value: collegeName,
            href: collegeHref,
            icon: Building2
          },
          {
            label: 'Program',
            value: admission.program?.title || 'Not Specified',
            icon: GraduationCap
          }
        ].filter(Boolean)}
      />

      <DetailContainer className='space-y-5 pb-16 pt-2 md:space-y-6 md:pt-4'>
        <DetailSubNav items={sections} />

        <DetailColumns aside={aside}>
          <DetailSection id='overview' eyebrow='About' title='Program Overview'>
            {admission.description ? (
              <HTMLRenderer html={admission.description} />
            ) : (
              <HTMLRenderer html="No detailed description provided for this program's admission. Please contact the college for more comprehensive information regarding the course structure and curriculum." />
            )}
          </DetailSection>

          <DetailSection
            id='eligibility'
            eyebrow='Requirements'
            title='Eligibility Criteria'
          >
            <div className='flex items-start gap-3 rounded-xl border border-line bg-sand p-4'>
              <div className='grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-line bg-card'>
                <FileText className='h-4 w-4 text-brand' aria-hidden />
              </div>
              <p className='text-sm leading-6 text-muted-foreground'>
                {admission.eligibility_criteria ||
                  'Eligibility criteria vary by program. Generally requires completion of higher secondary education or equivalent with specific grade requirements.'}
              </p>
            </div>
          </DetailSection>

          <DetailSection
            id='process'
            eyebrow='How to apply'
            title='Admission Process'
          >
            <div className='rounded-xl border border-line bg-sand p-4'>
              <p className='text-sm leading-6 text-muted-foreground'>
                {admission.admission_process ||
                  'Applicants must follow the standard application procedure conducted by the college.'}
              </p>
            </div>
          </DetailSection>

          <div className='space-y-4 xl:hidden'>{aside}</div>
        </DetailColumns>
      </DetailContainer>

      <ShareSection title={programTitle} type='admission' />
      <Footer />
    </DetailPage>
  )
}

export default AdmissionContent
