'use client'

import Footer from '../../../components/Frontpage/Footer'
import Header from '../../../components/Frontpage/Header'
import Navbar from '../../../components/Frontpage/Navbar'
import RelatedUniversities from './components/RelatedUniversities'
import ShareSection from '@/ui/organisms/common/ShareSection'
import UpperSection from './components/upperSection'
import UniversityOverview from './components/UniversityOverview'
import { DetailPage } from '@/ui/organisms/detail'

const UniversityContent = ({ university }) => {
  return (
    <DetailPage>
      <Header />
      <Navbar />
      {!university ? (
        <div className='flex min-h-[50vh] items-center justify-center px-5 text-center'>
          <p className='text-base font-semibold text-muted-foreground'>
            No university data available.
          </p>
        </div>
      ) : (
        <>
          <UpperSection university={university} />
          <UniversityOverview university={university} />
          <RelatedUniversities university={university} />
          <ShareSection title={university?.fullname} type='university' />
        </>
      )}
      <Footer />
    </DetailPage>
  )
}

export default UniversityContent
