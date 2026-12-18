import Header from '../../components/Frontpage/Header'
import Navbar from '../../components/Frontpage/Navbar'
import Footer from '../../components/Frontpage/Footer'

export const metadata = {
  title: 'Career Guidance and Career Options in Nepal',
  alternates: { canonical: '/career' },
  description:
    'Explore career paths, work opportunities and career guidance in Nepal. Browse listings and resources to learn about roles, skills and next steps for your professional plans.'
}

export default function CareerLayout({ children }) {
  return (
    <>
      <Header />
      <Navbar />
      {children}
      <Footer />
    </>
  )
}
