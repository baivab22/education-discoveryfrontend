import React from 'react'
import Navbar from '../../components/Frontpage/Navbar'
import Footer from '../../components/Frontpage/Footer'
import Header from '../../components/Frontpage/Header'
import Body from './components/Body'

export const metadata = {
  title: 'College Admissions in Nepal: Open Applications',
  alternates: { canonical: '/admission' },
  description:
    'Browse college and university admission notices in Nepal. Search opportunities by institution or course and review the application dates, eligibility and contact details provided in each listing.'
}

const page = () => {
  return (
    <>
      <Header />
      <Navbar />
      <Body />
      <Footer />
    </>
  )
}

export default page
