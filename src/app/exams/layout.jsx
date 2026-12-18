import Header from '../../components/Frontpage/Header'
import Navbar from '../../components/Frontpage/Navbar'
import Footer from '../../components/Frontpage/Footer'

export const metadata = {
  title: 'Entrance and Education Exams in Nepal',
  alternates: { canonical: '/exams' },
  description:
    'Find information about entrance and academic exams in Nepal. Search exam listings for available schedules, eligibility details, routines and related updates.'
}

export default function ExamsLayout({ children }) {
  return (
    <>
      <Header />
      <Navbar />
      {children}
      <Footer />
    </>
  )
}
