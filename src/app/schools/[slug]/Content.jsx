'use client'

import Footer from '../../../components/Frontpage/Footer'
import Header from '../../../components/Frontpage/Header'
import Navbar from '../../../components/Frontpage/Navbar'
import ImageSection from './components/upperSection'
import ApplyNow from './components/applyNow'
import RelatedSchool from './components/RelatedSchool'
import SchoolOverview from './components/SchoolOverview'
import ShareSection from '@/ui/organisms/common/ShareSection'
import { DetailPage } from '@/ui/organisms/detail'

const SchoolContent = ({ college }) => {
  return (
    <DetailPage>
      <Header />
      <Navbar />
      <ImageSection college={college} />
      <SchoolOverview college={college} />
      <ApplyNow college={college} />
      <RelatedSchool school={college} />
      <ShareSection title={college?.name} type='school' />
      <Footer />
    </DetailPage>
  )
}

export default SchoolContent
