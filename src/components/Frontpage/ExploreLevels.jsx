import Link from 'next/link'
import {
  ArrowUpRight,
  Award,
  BookOpen,
  BriefcaseBusiness,
  FileText,
  GraduationCap,
  School
} from 'lucide-react'
import SectionHeading from '@/ui/molecules/SectionHeading'

const levels = [
  {
    title: 'School & +2',
    detail: 'From SEE to Grade 12 — find the right foundation and stream.',
    href: '/schools',
    icon: School,
    tag: 'After SEE',
    accent: 'bg-marigold/15 text-ochre'
  },
  {
    title: "Bachelor's",
    detail: 'Compare degrees, colleges, fees, and locations.',
    href: '/degree',
    icon: GraduationCap,
    tag: 'Most explored',
    accent: 'bg-brand/10 text-brand'
  },
  {
    title: "Master's",
    detail: 'Plan your next academic move with confidence.',
    href: '/degree',
    icon: BookOpen,
    tag: 'Advanced study',
    accent: 'bg-plum/10 text-plum'
  },
  {
    title: 'Entrance exams',
    detail: 'Dates, syllabus, and preparation for every major exam.',
    href: '/exams',
    icon: FileText,
    tag: 'Prepare',
    accent: 'bg-sky/10 text-sky'
  },
  {
    title: 'Scholarships',
    detail: 'Find funding options by level, provider, and deadline.',
    href: '/scholarship',
    icon: Award,
    tag: 'Funding',
    accent: 'bg-clay/10 text-clay'
  },
  {
    title: 'Short courses',
    detail: 'Build practical, career-ready skills in weeks.',
    href: '/short-term-courses',
    icon: BriefcaseBusiness,
    tag: 'Skills',
    accent: 'bg-teal/10 text-teal'
  }
]

const ExploreLevels = () => (
  <div>
    <SectionHeading
      eyebrow='Choose your path'
      title='Start where you are.'
      description='Whether you just finished SEE or you are planning a master’s, every path has a clear starting point.'
      href='/programs'
      linkLabel='Browse all programs'
    />

    <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-3'>
      {levels.map((level, index) => {
        const Icon = level.icon
        const isFeatured = index === 0
        return (
          <Link
            key={level.title}
            href={level.href}
            className={`group relative flex flex-col justify-between overflow-hidden rounded-[1.5rem] border p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand ${
              isFeatured
                ? 'border-transparent bg-brand-sheen text-paper sm:col-span-2 lg:col-span-1'
                : 'border-line bg-card hover:border-brand/25'
            }`}
          >
            {isFeatured && (
              <>
                <span
                  aria-hidden
                  className='pointer-events-none absolute -right-14 -top-14 h-48 w-48 rounded-full border border-white/15'
                />
                <span
                  aria-hidden
                  className='pointer-events-none absolute -bottom-20 -right-6 h-56 w-56 rounded-full border border-white/10'
                />
              </>
            )}

            <div className='relative flex items-start justify-between gap-4'>
              <span
                className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${
                  isFeatured ? 'bg-white/12 text-paper' : level.accent
                }`}
              >
                <Icon className='h-6 w-6' aria-hidden />
              </span>
              <span
                className={`rounded-full px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-[0.1em] ${
                  isFeatured
                    ? 'bg-white/12 text-paper/80'
                    : 'bg-sand text-muted-foreground'
                }`}
              >
                {level.tag}
              </span>
            </div>

            <div className='relative mt-8'>
              <h3
                className={`font-display text-2xl font-semibold tracking-tight ${
                  isFeatured ? 'text-paper' : 'text-ink'
                }`}
              >
                {level.title}
              </h3>
              <p
                className={`mt-2 max-w-[34ch] text-[13.5px] leading-6 ${
                  isFeatured ? 'text-paper/75' : 'text-muted-foreground'
                }`}
              >
                {level.detail}
              </p>
            </div>

            <div
              className={`relative mt-6 flex items-center gap-2 text-[13px] font-semibold ${
                isFeatured ? 'text-marigold' : 'text-brand'
              }`}
            >
              Explore
              <ArrowUpRight
                className='h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5'
                aria-hidden
              />
            </div>
          </Link>
        )
      })}
    </div>
  </div>
)

export default ExploreLevels
