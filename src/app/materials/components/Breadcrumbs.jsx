import Link from 'next/link'
import { ChevronRight, Home } from 'lucide-react'
import { breadcrumbJsonLd, materialPath, structuredDataScript } from '../seo'

export default function Breadcrumbs({ breadcrumb = [] }) {
  if (!breadcrumb.length) return null

  return (
    <>
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={structuredDataScript(
          breadcrumbJsonLd(breadcrumb)
        )}
      />
      <nav aria-label='Breadcrumb' className='mb-6'>
        <ol className='flex flex-wrap items-center gap-x-1.5 gap-y-2 text-xs font-medium text-gray-500'>
          {breadcrumb.map((item, index) => {
            const isLast = index === breadcrumb.length - 1
            const href = materialPath(breadcrumb.slice(0, index + 1))
            const label = item.title || item.label

            return (
              <li
                key={`${item.slug || 'root'}-${index}`}
                className='flex items-center gap-1.5'
              >
                {index > 0 ? (
                  <ChevronRight
                    size={13}
                    className='text-gray-300'
                    aria-hidden
                  />
                ) : null}
                {isLast ? (
                  <span
                    className='font-semibold text-[#1E7167]'
                    aria-current='page'
                  >
                    {label}
                  </span>
                ) : (
                  <Link
                    href={href}
                    className='inline-flex items-center gap-1.5 rounded-md px-1 py-0.5 hover:bg-[#1E7167]/5 hover:text-[#1E7167] transition-colors'
                  >
                    {index === 0 ? <Home size={13} aria-hidden /> : null}
                    {label}
                  </Link>
                )}
              </li>
            )
          })}
        </ol>
      </nav>
    </>
  )
}
