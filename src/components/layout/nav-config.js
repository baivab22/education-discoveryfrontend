import {
  Award,
  BookOpen,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  Compass,
  FileText,
  GraduationCap,
  LibraryBig,
  Newspaper,
  PlayCircle,
  School,
  Sparkles,
  Trophy,
  Users
} from 'lucide-react'

// Primary navigation is intentionally short: one entry per high-intent student
// task. Exams and scholarships live inside the "More" menu so Study Materials
// can stay visible.
export const primaryNav = [
  { href: '/colleges', label: 'Colleges', icon: Building2 },
  { href: '/courses', label: 'Courses', icon: BookOpen },
  { href: '/degree', label: 'Degrees', icon: GraduationCap },
  { href: '/materials', label: 'Study Materials', icon: LibraryBig }
]

export const megaGroups = [
  {
    title: 'Explore',
    links: [
      { href: '/schools', label: 'Schools & +2', icon: School },
      { href: '/universities', label: 'Universities', icon: Building2 },
      { href: '/programs', label: 'Programs', icon: LibraryBig },
      { href: '/admission', label: 'Admissions', icon: Compass },
      { href: '/top-colleges', label: 'Rankings', icon: Trophy },
      {
        href: '/short-term-courses',
        label: 'Short courses',
        icon: Sparkles
      }
    ]
  },
  {
    title: 'Prepare',
    links: [
      { href: '/scholarship', label: 'Scholarships', icon: Award },
      { href: '/exams', label: 'Entrance exams', icon: FileText },
      { href: '/consultancy', label: 'Consultancy', icon: Users },
      { href: '/career-guidance', label: 'Career guidance', icon: Compass },
      { href: '/vacancies', label: 'Vacancies', icon: BriefcaseBusiness }
    ]
  },
  {
    title: 'Stay updated',
    links: [
      { href: '/news', label: 'News & notices', icon: Newspaper },
      { href: '/events', label: 'Events', icon: CalendarDays },
      { href: '/blogs', label: 'Journal', icon: BookOpen },
      { href: '/watch', label: 'Videos', icon: PlayCircle }
    ]
  }
]

export const footerExplore = [
  { href: '/colleges', label: 'Colleges' },
  { href: '/schools', label: 'Schools' },
  { href: '/universities', label: 'Universities' },
  { href: '/courses', label: 'Courses' },
  { href: '/degree', label: 'Degrees' },
  { href: '/programs', label: 'Programs' }
]

export const footerDiscover = [
  { href: '/scholarship', label: 'Scholarships' },
  { href: '/exams', label: 'Entrance exams' },
  { href: '/admission', label: 'Admissions' },
  { href: '/top-colleges', label: 'Rankings' },
  { href: '/short-term-courses', label: 'Short-term courses' },
  { href: '/materials', label: 'Study materials' }
]

export const footerCompany = [
  { href: '/about-us', label: 'About us' },
  { href: '/contact', label: 'Contact' },
  { href: '/faqs', label: 'FAQs' },
  { href: '/career', label: 'Careers' },
  { href: '/promote-college-school', label: 'List your institution' },
  { href: '/advertising-policy', label: 'Advertising policy' }
]

export const footerUpdates = [
  { href: '/news', label: 'News' },
  { href: '/events', label: 'Events' },
  { href: '/blogs', label: 'Journal' },
  { href: '/watch', label: 'Videos' },
  { href: '/career-guidance', label: 'Career guidance' },
  { href: '/vacancies', label: 'Vacancies' }
]

export const popularSearches = [
  { label: 'MBBS', query: 'MBBS' },
  { label: 'BBA', query: 'BBA' },
  { label: 'BSc CSIT', query: 'BSc CSIT' },
  { label: 'Nursing', query: 'Nursing' },
  { label: 'BBS', query: 'BBS' }
]

export const isNavActive = (pathname, href) =>
  href === '/'
    ? pathname === '/' || pathname === ''
    : pathname?.startsWith(href)
