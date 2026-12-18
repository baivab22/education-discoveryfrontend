import Navbar from '../../components/Frontpage/Navbar'
import Header from '../../components/Frontpage/Header'
import Footer from '../../components/Frontpage/Footer'
import WishlistContent from './components/WishlistContent'

export const metadata = {
  title: 'Saved Colleges',
  robots: { index: false, follow: true }
}

const WishlistPage = () => {
  return (
    <div>
      <Header />
      <Navbar />
      <WishlistContent />
      <Footer />
    </div>
  )
}

export default WishlistPage
