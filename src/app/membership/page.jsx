import React, { Suspense } from 'react'
import Link from 'next/link'
import { ShieldCheck, Sparkles, Wallet } from 'lucide-react'
import Header from '@/components/Frontpage/Header'
import Navbar from '@/components/Frontpage/Navbar'
import Footer from '@/components/Frontpage/Footer'
import MembershipForm from './components/MembershipForm'

export const metadata = {
  title: 'Membership Application',
  description:
    'Apply for CollegePaila membership by choosing a level and sharing your study interests. Review membership pricing and the benefits listed for each available option.',
  alternates: {
    canonical: '/membership'
  }
}

const HIGHLIGHTS = [
  {
    icon: ShieldCheck,
    title: 'Verified by CollegePaila',
    text: 'Reviewed by our team before activation — no spam, no random trainers.'
  },
  {
    icon: Sparkles,
    title: 'Free Grade 12 prep',
    text: 'Board exam preparation is included free for every +2 member.'
  },
  {
    icon: Wallet,
    title: 'Pay your way',
    text: 'eSewa, Khalti or bank transfer. Upload your payment proof so we can verify and activate your membership.'
  }
]

const MembershipFormSkeleton = () => (
  <div className='w-full max-w-5xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl shadow-slate-200/80'>
    <div
      className='h-48 w-full'
      style={{
        background: `linear-gradient(120deg, #1E7167 0%, #2A8C80 55%, #2A8C80 100%)`
      }}
    />
    <div className='space-y-4 px-7 py-10 sm:px-10'>
      <div className='h-3 w-40 animate-pulse rounded-full bg-slate-100' />
      <div className='h-7 w-2/3 animate-pulse rounded-full bg-slate-100' />
      <div className='grid grid-cols-1 gap-4 sm:grid-cols-3'>
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className='h-36 animate-pulse rounded-2xl border border-slate-100 bg-slate-50'
          />
        ))}
      </div>
    </div>
  </div>
)

const MembershipPage = () => {
  return (
    <>
      <Header />
      <Navbar />
      <div className='min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-50'>
        <div className='mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:py-16'>
          <div className='mb-10 text-center'>
            <p className='mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#175A52]'>
              CollegePaila Membership
            </p>
            <h1 className='mx-auto max-w-3xl font-poppins text-3xl font-bold tracking-tight text-slate-900 lg:text-[42px] lg:leading-tight'>
              Apply for CollegePaila{' '}
              <span className='text-[#1E7167]'>membership</span>
            </h1>
            <p className='mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-500'>
              Choose a membership level and share your education interests in
              the application form. You can review pricing and membership
              details before applying.
            </p>
            <div className='mt-5 text-sm text-slate-500'>
              Want to compare levels first?{' '}
              <Link
                href='/student-membership-pricing'
                className='font-semibold text-[#1E7167] underline-offset-4 hover:underline'
              >
                See membership pricing
              </Link>
            </div>
          </div>

          <div className='flex flex-col items-center'>
            <div className='w-full max-w-5xl'>
              <Suspense fallback={<MembershipFormSkeleton />}>
                <MembershipForm />
              </Suspense>
            </div>
          </div>

          <div className='mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-4 sm:grid-cols-3'>
            {HIGHLIGHTS.map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.title}
                  className='rounded-2xl border border-slate-200 bg-white/80 p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1E7167]/40 hover:shadow-md'
                >
                  <div className='mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#1E7167]/10 text-[#1E7167]'>
                    <Icon size={20} />
                  </div>
                  <h2 className='text-[15px] font-bold text-slate-900'>
                    {item.title}
                  </h2>
                  <p className='mt-1.5 text-[13px] leading-relaxed text-slate-500'>
                    {item.text}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}

export default MembershipPage
