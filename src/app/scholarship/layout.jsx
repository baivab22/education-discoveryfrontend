import Header from '../../components/Frontpage/Header'
import Navbar from '../../components/Frontpage/Navbar'
import Footer from '../../components/Frontpage/Footer'

export const metadata = {
  title: 'Scholarships in Nepal: Eligibility and Applications',
  alternates: { canonical: '/scholarship' },
  description:
    'Search scholarship opportunities for students in Nepal. Review the eligibility, deadlines, award details and application instructions included with each scholarship listing.'
}

export default function ScholarshipLayout({ children }) {
  return (
    <>
      <Header />
      <Navbar />
      {children}
      <Footer />
    </>
  )
}
