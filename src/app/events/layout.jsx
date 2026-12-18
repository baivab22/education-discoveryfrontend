import Header from '../../components/Frontpage/Header'
import Navbar from '../../components/Frontpage/Navbar'
import Footer from '../../components/Frontpage/Footer'

export const metadata = {
  title: 'Education Events in Nepal: Fairs and Workshops',
  alternates: { canonical: '/events' },
  description:
    'Find education events in Nepal, including college fairs, workshops, seminars and student activities. Review event dates, venues and participation details in each listing.'
}

export default function EventsLayout({ children }) {
  return (
    <>
      <Header />
      <Navbar />
      {children}
      <Footer />
    </>
  )
}
