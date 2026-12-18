import Header from '../../components/Frontpage/Header'
import Navbar from '../../components/Frontpage/Navbar'
import Footer from '../../components/Frontpage/Footer'

export const metadata = {
  title: 'Study Materials, Notes and Syllabuses for Students',
  alternates: { canonical: '/materials' },
  description:
    'Browse study materials, notes, syllabuses and learning resources organized by subject and academic level. Find resources to support exam preparation and coursework in Nepal.'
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
