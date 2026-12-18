import React from 'react'
import Header from '@/components/Frontpage/Header'
import Navbar from '@/components/Frontpage/Navbar'
import Footer from '@/components/Frontpage/Footer'
import Body from './components/Body'

export const metadata = {
  title: 'Courses and Degree Programs in Nepal',
  alternates: { canonical: '/programs' },
  description:
    'Search academic programs offered in Nepal by subject, degree and discipline. Review course details and discover colleges or universities associated with each program.'
}

const ProgramsPage = () => {
  return (
    <>
      <Header />
      <Navbar />
      <Body />
      <Footer />
    </>
  )
}

export default ProgramsPage
