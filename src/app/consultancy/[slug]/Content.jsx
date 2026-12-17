'use client'

import { useRouter } from 'next/navigation'
import ImageSection from './components/upperSection'
import ConsultancyOverview from './components/ConsultancyOverview'
import RelatedConsultancies from './components/RelatedConsultancies'
import ApplyNow from './components/ApplyNow'
import ContactNow from './components/ContactNow'
import ShareSection from '@/ui/organisms/common/ShareSection'
import { DetailPage } from '@/ui/organisms/detail'

const ConsultancyContent = ({ consultancy }) => {
  const router = useRouter()

  if (!consultancy) {
    return (
      <DetailPage>
        <div className='flex min-h-[60vh] items-center justify-center px-5'>
          <div className='max-w-md text-center'>
            <p className='eyebrow'>Not found</p>
            <h1 className='mt-2 font-display text-2xl font-semibold text-ink'>
              Consultancy not found
            </h1>
            <p className='mt-3 text-sm leading-6 text-muted-foreground'>
              The consultancy you&apos;re looking for doesn&apos;t exist or was
              removed.
            </p>
            <button
              type='button'
              onClick={() => router.push('/consultancy')}
              className='btn btn-primary mt-6 min-h-11'
            >
              Back to consultancies
            </button>
          </div>
        </div>
      </DetailPage>
    )
  }

  return (
    <DetailPage>
      <ImageSection consultancy={consultancy} />
      <ConsultancyOverview consultancy={consultancy} />
      <ApplyNow consultancy={consultancy} />
      <ContactNow consultancy={consultancy} />
      <RelatedConsultancies consultancy={consultancy} />
      <ShareSection
        title={consultancy?.title || consultancy?.name}
        type='consultancy'
      />
    </DetailPage>
  )
}

export default ConsultancyContent
