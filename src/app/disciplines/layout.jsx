import Header from '../../components/Frontpage/Header'
import Navbar from '../../components/Frontpage/Navbar'
import Footer from '../../components/Frontpage/Footer'

export const metadata = {
  title: 'Study Fields and Academic Disciplines in Nepal',
  alternates: { canonical: '/disciplines' },
  description:
    'Browse academic disciplines available in Nepal, including management, science, arts and engineering. Explore related degree programs and find institutions offering courses in each field.'
}

export default function DisciplinesLayout({ children }) {
  return (
    <>
      <Header />
      <Navbar />
      {children}
      <Footer />
    </>
  )
}
