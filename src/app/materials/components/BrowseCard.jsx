import Link from 'next/link'
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  FileText,
  GraduationCap
} from 'lucide-react'

const ICONS = {
  level: GraduationCap,
  course: BookOpen,
  period: CalendarDays,
  resource: FileText
}

const countOf = (item) =>
  item.count ?? item.counts?.materials ?? 0

export default function BrowseCard({ item, type = 'level', href }) {
  const Icon = ICONS[type] || FileText
  const count = countOf(item)

  return (
    <Link
      href={href}
      className='group flex h-full flex-col justify-between rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#1E7167]/30 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E7167]/40'
    >
      <div>
        <div className='flex items-start justify-between gap-3'>
          <span className='flex h-11 w-11 items-center justify-center rounded-xl bg-[#1E7167]/5 text-[#1E7167] transition-colors group-hover:bg-[#1E7167] group-hover:text-white'>
            <Icon size={20} aria-hidden />
          </span>
          {count > 0 ? (
            <span className='rounded-full bg-blue-50 px-2.5 py-1 text-[10px] font-bold text-[#1E7167]'>
              {count} {count === 1 ? 'resource' : 'resources'}
            </span>
          ) : null}
        </div>

        <h3 className='mt-4 text-base font-bold text-gray-900 transition-colors group-hover:text-[#1E7167]'>
          {item.title || item.label}
        </h3>
        {item.description ? (
          <p className='mt-1.5 line-clamp-2 text-xs leading-relaxed text-gray-500'>
            {item.description}
          </p>
        ) : null}
      </div>

      <div className='mt-5 flex items-center gap-1.5 text-xs font-bold text-[#1E7167]'>
        <span>Explore</span>
        <ArrowRight
          size={14}
          className='transition-transform group-hover:translate-x-1'
          aria-hidden
        />
      </div>
    </Link>
  )
}
