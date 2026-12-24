import { DM_Sans, Bricolage_Grotesque } from 'next/font/google'
import Script from 'next/script'
import './globals.css'
import { Toaster } from '@/ui/shadcn/toaster'
import ReduxProvider from '../ui/molecules/ReduxProvider'
import ReactQueryContainer from '@/container/HOC/ReactQueryContainer'
import BProgressProvider from '../ui/molecules/BProgressProvider'
import StickyBottomAd from '@/components/Frontpage/StickyBottomAd'
import ScrollMotionProvider from '@/components/motion/ScrollMotionProvider'

const SITE_URL = 'https://www.collegepaila.com'
const GA_MEASUREMENT_ID = ''

const dmSans = DM_Sans({
  variable: '--font-dm-sans',
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500', '600', '700', '800']
})

const bricolage = Bricolage_Grotesque({
  variable: '--font-display',
  subsets: ['latin'],
  display: 'swap'
})

export const viewport = {
  themeColor: '#0d4f48',
  width: 'device-width',
  initialScale: 1
}

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Colleges, Courses & Scholarships in Nepal',
    template: '%s | CollegePaila'
  },
  applicationName: 'CollegePaila',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1
    }
  },
  description:
    'Search colleges, universities, schools, courses, scholarships and admissions in Nepal. Compare study options by location, program and institution with CollegePaila.',
  keywords: [
    'CollegePaila',
    'collegepaila',
    'colleges in Nepal',
    'courses in Nepal',
    'scholarships in Nepal',
    'college admissions Nepal'
  ],
  openGraph: {
    title: 'Search Colleges, Courses and Scholarships in Nepal',
    description:
      'Find colleges, universities, schools, degree programs, scholarships and admission information across Nepal.',
    url: SITE_URL,
    siteName: 'CollegePaila',
    images: [
      {
        url: '/images/og-collegepaila.png',
        width: 1200,
        height: 630,
        alt: 'CollegePaila — Find the college that fits the life you want'
      }
    ],
    locale: 'en_US',
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Education Directory for Nepal',
    description:
      'Search colleges, courses, scholarships and education opportunities across Nepal with CollegePaila.',
    images: ['/images/og-collegepaila.png']
  },
  icons: {
    icon: '/faviconnew.png'
  }
}

export default function RootLayout({ children }) {
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: 'CollegePaila',
        url: SITE_URL,
        logo: {
          '@type': 'ImageObject',
          url: `${SITE_URL}/images/collegepailalogo.png`
        },
        description:
          'Explore colleges, courses, scholarships and education opportunities across Nepal.'
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        name: 'CollegePaila',
        url: SITE_URL,
        publisher: { '@id': `${SITE_URL}/#organization` },
        inLanguage: 'en'
      }
    ]
  }

  return (
    <html lang='en'>
      <body
        className={`${dmSans.variable} ${bricolage.variable} font-sans antialiased`}
        suppressHydrationWarning
      >
        <ScrollMotionProvider />
        <a
          href='#page-content'
          className='sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-xl focus:bg-card focus:px-4 focus:py-3 focus:text-ink focus:shadow-panel focus:ring-2 focus:ring-brand'
        >
          Skip to content
        </a>
        <script
          type='application/ld+json'
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <ReduxProvider>
          <ReactQueryContainer>
            <BProgressProvider>
              <div id='page-content'>{children}</div>
            </BProgressProvider>
            <Toaster />
            <StickyBottomAd />
          </ReactQueryContainer>
        </ReduxProvider>
        {GA_MEASUREMENT_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
              strategy='afterInteractive'
            />
            <Script id='google-analytics' strategy='afterInteractive'>
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());

                gtag('config', '${GA_MEASUREMENT_ID}');
              `}
            </Script>
          </>
        )}
      </body>
    </html>
  )
}
