import Link from 'next/link'
import Header from '../../../components/Frontpage/Header'
import Navbar from '../../../components/Frontpage/Navbar'
import Footer from '../../../components/Frontpage/Footer'
import { DetailPage } from '@/ui/organisms/detail'
import { ArrowRight, BookOpen } from 'lucide-react'

export const metadata = {
  title: 'Courses',
  description: 'Browse courses on CollegePaila.',
  robots: { index: false, follow: true }
}

export default function CourseSlugPage() {
  return (
    <>
      <Header />
      <Navbar />
      <DetailPage>
        <div className='u-container flex min-h-[55vh] w-full items-center justify-center py-16'>
          <div className='max-w-lg rounded-2xl border border-line bg-card p-8 text-center shadow-card sm:p-10'>
            <div className='mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-brand/10 text-brand'>
              <BookOpen className='h-7 w-7' aria-hidden />
            </div>
            <p className='eyebrow mt-6 justify-center'>Courses</p>
            <h1 className='mt-3 font-display text-2xl font-semibold tracking-[-0.03em] text-ink sm:text-3xl'>
              Course details coming soon
            </h1>
            <p className='mt-3 text-sm leading-7 text-muted-foreground sm:text-base'>
              This course page is not available yet. Explore our degrees and
              programs to find the right path for you.
            </p>
            <div className='mt-6 flex flex-wrap items-center justify-center gap-3'>
              <Link href='/degree' className='btn btn-primary min-h-11 px-5'>
                Browse degrees
                <ArrowRight className='h-4 w-4' aria-hidden />
              </Link>
              <Link href='/programs' className='btn btn-outline min-h-11 px-5'>
                Browse programs
              </Link>
            </div>
          </div>
        </div>
      </DetailPage>
      <Footer />
    </>
  )
}
