import { Suspense } from 'react'
import Footer from '../../components/Frontpage/Footer'
import Header from '../../components/Frontpage/Header'
import Navbar from '../../components/Frontpage/Navbar'
import Body from './components/Body'

export const metadata = {
  title: 'Colleges in Nepal: Search and Compare',
  alternates: { canonical: '/colleges' },
  description:
    'Search colleges across Nepal by name, location, affiliation and program. Review college profiles, available courses and admission information to compare your study options.'
}

const Page = () => {
  return (
    <>
      <Header />
      <Navbar />
      {/* <Featured /> */}
      <Suspense fallback={null}>
        <Body />
      </Suspense>
      <Footer />
    </>
  )
}

export default Page
