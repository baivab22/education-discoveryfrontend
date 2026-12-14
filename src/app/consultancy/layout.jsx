import Header from '../../components/Frontpage/Header'
import Navbar from '../../components/Frontpage/Navbar'
import Footer from '../../components/Frontpage/Footer'

export const metadata = {
  title: 'Educational Consultancies in Nepal: Study Guidance',
  description:
    'Find education consultancies in Nepal and review their services, locations and study destinations. Compare available guidance for admissions, course selection and overseas study planning.'
}

export default function ConsultancyLayout({ children }) {
  return (
    <>
      <Header />
      <Navbar />
      {children}
      <Footer />
    </>
  )
}
