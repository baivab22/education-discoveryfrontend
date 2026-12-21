import Header from '../../components/Frontpage/Header'
import Navbar from '../../components/Frontpage/Navbar'
import Footer from '../../components/Frontpage/Footer'

export const metadata = {
  title: 'Education Articles on Study, Careers and Admissions',
  alternates: { canonical: '/blogs' },
  description:
    'Read articles about colleges, courses, career planning, admissions, examinations and scholarships in Nepal. Browse practical education guides and student resources from CollegePaila.'
}

export default function BlogsLayout({ children }) {
  return (
    <>
      <Header />
      <Navbar />
      {children}
      <Footer />
    </>
  )
}
