import Header from '../../components/Frontpage/Header'
import Navbar from '../../components/Frontpage/Navbar'
import Footer from '../../components/Frontpage/Footer'

export const metadata = {
  title: 'Contact: Support and Partnerships',
  alternates: { canonical: '/contact' },
  description:
    'Contact CollegePaila with questions about college listings, education resources, partnerships or website support. Use the contact details and enquiry form on this page.'
}

export default function ContactLayout({ children }) {
  return (
    <>
      <Header />
      <Navbar />
      {children}
      <Footer />
    </>
  )
}
