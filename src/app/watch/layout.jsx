import Header from '../../components/Frontpage/Header'
import Footer from '../../components/Frontpage/Footer'
import Navbar from '@/components/Frontpage/Navbar'

export const metadata = {
  title: 'Education Videos on Colleges, Courses and Careers',
  alternates: { canonical: '/watch' },
  description:
    'Watch videos about colleges, degree programs, careers and student guidance in Nepal. Explore visual explainers and education content from CollegePaila.'
}

const WatchLayout = ({ children }) => {
  return (
    <>
      <Header />
      <Navbar />
      <div className='min-h-screen bg-gray-50'>{children}</div>
      <Footer />
    </>
  )
}

export default WatchLayout
