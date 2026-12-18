import React from 'react'
// import AdLayout from '../../components/Frontpage/AdLayout'
import Footer from '../../components/Frontpage/Footer'
import Header from '../../components/Frontpage/Header'
import Navbar from '../../components/Frontpage/Navbar'
// import Featured from './components/Featured'
import Body from './components/Body'

export const metadata = {
  title: 'Universities in Nepal: Programs and Profiles',
  alternates: { canonical: '/universities' },
  description:
    'Explore universities in Nepal and review their profiles, affiliated colleges and available study programs. Search by university name to find information relevant to your education plans.'
}

const UniversityPage = () => {
  return (
    <>
      <Header />
      <Navbar />
      {/* <Featured /> */}
      <Body />
      <Footer />
    </>
  )
}

export default UniversityPage
