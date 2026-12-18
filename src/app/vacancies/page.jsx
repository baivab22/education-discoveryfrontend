import Navbar from '../../components/Frontpage/Navbar'
import Footer from '../../components/Frontpage/Footer'
import Header from '../../components/Frontpage/Header'
import VacanciesContent from './components/VacanciesContent'

export const metadata = {
  title: 'Jobs and Vacancies in Nepal: Education Careers',
  alternates: { canonical: '/vacancies' },
  description:
    'Browse job vacancies and career opportunities in Nepal’s education sector. Search openings by role or organization and review the responsibilities and application details in each listing.'
}

export default function VacanciesPage() {
  return (
    <>
      <Header />
      <Navbar />
      <VacanciesContent />
      <Footer />
    </>
  )
}
