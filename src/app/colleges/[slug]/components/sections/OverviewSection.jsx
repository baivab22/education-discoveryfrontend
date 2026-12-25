'use client'

import HTMLRenderer from '@/ui/HTMLRenderer'
import { DetailSection } from '@/ui/organisms/detail'

const OverviewSection = ({ college }) => {
  const description = college?.description || ''
  const universities = college?.universities || []
  const degrees = college?.degrees || []

  if (!description && !college?.content) return null

  return (
    <DetailSection eyebrow='About the college' title='Overview'>
      {description ? (
        <article className='max-w-[70ch]'>
          <p className='whitespace-pre-wrap text-[15px] leading-7 text-muted-foreground'>
            {description}
          </p>
        </article>
      ) : null}

      {college?.content ? (
        <div className='mt-5 border-t border-line pt-5'>
          <HTMLRenderer html={college.content} />
        </div>
      ) : null}

      {universities.length > 0 ? (
        <div className='mt-8'>
          <h3 className='mb-3 text-base font-semibold text-ink'>
            University affiliations
          </h3>
          <div className='overflow-x-auto rounded-xl border border-line'>
            <table className='w-full text-left text-sm'>
              <thead className='bg-sand/70'>
                <tr>
                  <th className='px-4 py-3 font-semibold text-ink'>University affiliation</th>
                  <th className='px-4 py-3 font-semibold text-ink'>QS rank</th>
                  <th className='px-4 py-3 font-semibold text-ink'>THE rank</th>
                </tr>
              </thead>
              <tbody>
                {universities.map((university) => (
                  <tr key={university.id || university.slug} className='border-t border-line'>
                    <td className='px-4 py-3 font-medium text-ink'>{university.fullname || university.name}</td>
                    <td className='px-4 py-3 text-muted-foreground'>{university.qs_ranking ?? '-'}</td>
                    <td className='px-4 py-3 text-muted-foreground'>{university.the_ranking ?? '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : null}

      {degrees.length > 0 ? (
        <div className='mt-8'>
          <h3 className='mb-3 text-base font-semibold text-ink'>
            Offered degrees
          </h3>
          <div className='overflow-x-auto rounded-xl border border-line'>
            <table className='w-full text-left text-sm'>
              <thead className='bg-sand/70'>
                <tr>
                  <th className='px-4 py-3 font-semibold text-ink'>Degree title</th>
                  <th className='px-4 py-3 font-semibold text-ink'>Short name</th>
                </tr>
              </thead>
              <tbody>
                {degrees.map((degree) => (
                  <tr key={degree.id || degree.slug} className='border-t border-line'>
                    <td className='px-4 py-3 font-medium text-ink'>{degree.title}</td>
                    <td className='px-4 py-3 text-muted-foreground'>{degree.short_name || '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : null}
    </DetailSection>
  )
}

export default OverviewSection
