import React from 'react'
import Navbar from '../../../components/Frontpage/Navbar'
import Footer from '../../../components/Frontpage/Footer'
import Header from '../../../components/Frontpage/Header'
import Hero from './components/Hero'
import Description from './components/Description'
import Cardlist from './components/Cardlist'

export const metadata = {
  robots: { index: false, follow: true }
}

const page = () => {
  return (
    <div>
      <Hero />
      <Description />
      <Cardlist />
    </div>
  )
}

export default page
