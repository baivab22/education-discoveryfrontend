import Navbar from '../../components/Frontpage/Navbar'
import Footer from '../../components/Frontpage/Footer'
import Header from '../../components/Frontpage/Header'
import Body from './components/Body'

export const metadata = {
  title: 'Schools in Nepal: Search by Location and Level',
  alternates: { canonical: '/schools' },
  description:
    'Find schools across Nepal and narrow your search by location, school level and other available profile details. Compare school information to shortlist options for your family.'
}

const page = () => {
  return (
    <>
      <Header />
      <Navbar />
      <Body />
      <Footer />
    </>
  )
}

export default page
