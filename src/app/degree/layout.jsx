import Header from '../../components/Frontpage/Header'
import Navbar from '../../components/Frontpage/Navbar'
import Footer from '../../components/Frontpage/Footer'

export const metadata = {
  title: 'Degree Programs in Nepal: BBA, BIM, BCA and More',
  alternates: { canonical: '/degree' },
  description:
    'Explore bachelor’s and other degree programs offered in Nepal. Compare subjects, course structure, eligibility information and colleges offering each degree.'
}

export default function DegreeLayout({ children }) {
  return (
    <>
      <Header />
      <Navbar />
      {children}
      <Footer />
    </>
  )
}
