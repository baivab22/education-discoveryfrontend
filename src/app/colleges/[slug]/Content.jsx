'use client'
import React, { useState, useEffect, useRef } from 'react'
import Navbar from '../../../components/Frontpage/Navbar'
import Header from '../../../components/Frontpage/Header'
import Footer from '../../../components/Frontpage/Footer'
import ImageSection from './components/upperSection'
import CollegeOverview from './components/NewCollegeOverview'
import RelatedColleges from './components/RelatedColleges'
import ShareSection from '@/ui/organisms/common/ShareSection'
import { DetailPage } from '@/ui/organisms/detail'

const CollegeContent = ({
  college,
  relatedItems = [],
  fromCollegeRankings = false,
  collegeRankingDegreeSlug = null
}) => {
  const [isRelatedVisible, setIsRelatedVisible] = useState(false)
  const relatedRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsRelatedVisible(entry.isIntersecting)
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px' // Trigger slightly before reaching the section
      }
    )

    if (relatedRef.current) {
      observer.observe(relatedRef.current)
    }

    return () => {
      if (relatedRef.current) {
        observer.unobserve(relatedRef.current)
      }
    }
  }, [])

  return (
    <DetailPage>
      <Header />
      <Navbar />
      <ImageSection
        college={college}
        fromCollegeRankings={fromCollegeRankings}
        collegeRankingDegreeSlug={collegeRankingDegreeSlug}
      />
      <CollegeOverview college={college} />

      <div ref={relatedRef}>
        <RelatedColleges college={college} items={relatedItems} />
      </div>

      {/* Share Section - Hidden when related colleges are visible */}
      <ShareSection
        title={college?.name}
        type='college'
        isVisible={!isRelatedVisible}
      />

      <Footer />
    </DetailPage>
  )
}

export default CollegeContent
