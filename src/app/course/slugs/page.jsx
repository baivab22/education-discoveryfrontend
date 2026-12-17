'use client'

import React from 'react'
import Navbar from '../../../components/Frontpage/Navbar'
import Footer from '../../../components/Frontpage/Footer'
import Header from '../../../components/Frontpage/Header'
import ImageSection from './components/upperSection'
import Syllabus from './components/syllabus'
import ApplyNow from './components/applyNow'
import RelatedCourses from './components/RelatedCourses'
import { DetailPage } from '@/ui/organisms/detail'

const CourseDescription = () => {
  return (
    <>
      <Header />
      <Navbar />
      <DetailPage>
        <ImageSection />
        <Syllabus />
        <ApplyNow />
        <RelatedCourses />
      </DetailPage>
      <Footer />
    </>
  )
}

export default CourseDescription
