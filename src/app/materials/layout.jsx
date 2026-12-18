import Header from '../../components/Frontpage/Header'
import Navbar from '../../components/Frontpage/Navbar'
import Footer from '../../components/Frontpage/Footer'

export const metadata = {
  title: 'Study Materials, Notes and Syllabuses for Students',
  description:
    'Browse study materials by level, course, semester or year. Find notes, syllabuses and other learning resources for exam preparation and coursework in Nepal.'
}

export default function MaterialsLayout({ children }) {
  return (
    <>
      <Header />
      <Navbar />
      {children}
      <Footer />
    </>
  )
}
