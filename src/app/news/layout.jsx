import Header from '../../components/Frontpage/Header'
import Navbar from '../../components/Frontpage/Navbar'
import Footer from '../../components/Frontpage/Footer'

export const metadata = {
  title: 'Education News and Notices in Nepal',
  alternates: { canonical: '/news' },
  description:
    'Read education news, notices and updates relevant to students in Nepal. Browse announcements about admissions, examinations, scholarships and academic opportunities.'
}

export default function NewsLayout({ children }) {
  return (
    <>
      <Header />
      <Navbar />
      {children}
      <Footer />
    </>
  )
}
