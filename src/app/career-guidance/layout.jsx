import Header from '../../components/Frontpage/Header'
import Navbar from '../../components/Frontpage/Navbar'
import Footer from '../../components/Frontpage/Footer'

export const metadata = {
  title: 'Career and Course Guidance for Students in Nepal',
  alternates: { canonical: '/career-guidance' },
  description:
    'Request guidance on choosing a course, degree or career path. Share your study interests and contact details to ask the CollegePaila team about available counseling.'
}

export default function CareerGuidanceLayout({ children }) {
  return (
    <>
      <Header />
      <Navbar />
      {children}
      <Footer />
    </>
  )
}
