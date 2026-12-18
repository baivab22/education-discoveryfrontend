import Header from '@/components/Frontpage/Header'
import Navbar from '@/components/Frontpage/Navbar'
import Footer from '@/components/Frontpage/Footer'

export const metadata = {
  title: 'Short-Term and Skills Courses in Nepal',
  alternates: { canonical: '/short-term-courses' },
  description:
    'Explore short-term, vocational and professional training courses in Nepal. Compare course topics, duration, providers and other details available in each listing.'
}

export default function ShortTermCoursesLayout({ children }) {
  return (
    <>
      <Header />
      <Navbar />
      {children}
      <Footer />
    </>
  )
}
