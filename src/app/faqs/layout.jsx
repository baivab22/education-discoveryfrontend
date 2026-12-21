import Header from '@/components/Frontpage/Header'
import Navbar from '@/components/Frontpage/Navbar'
import Footer from '@/components/Frontpage/Footer'

export const metadata = {
  title: 'FAQs: Colleges, Courses and Applications',
  alternates: { canonical: '/faqs' },
  description:
    'Find answers to common questions about searching college profiles, exploring courses, using study resources and contacting CollegePaila.'
}

export default function FAQsLayout({ children }) {
  return (
    <>
      <Header />
      <Navbar />
      {children}
      <Footer />
    </>
  )
}
