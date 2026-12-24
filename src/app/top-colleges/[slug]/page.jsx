import Link from 'next/link'
import Image from 'next/image'
import {
  ArrowUpRight,
  Building2,
  GraduationCap,
  MapPin,
  Trophy
} from 'lucide-react'
import Header from '@/components/Frontpage/Header'
import Navbar from '@/components/Frontpage/Navbar'
import Footer from '@/components/Frontpage/Footer'
import HTMLRenderer from '@/ui/HTMLRenderer'
import EmptyState from '@/ui/shadcn/EmptyState'
import ShareSection from '@/ui/organisms/common/ShareSection'
import {
  DetailChip,
  DetailContainer,
  DetailHero,
  DetailPage,
  DetailSection,
  DetailSubNav
} from '@/ui/organisms/detail'
import { cn } from '@/app/lib/utils'
import { getRankingsByDegreeSlug } from '../actions'

export async function generateMetadata({ params }) {
  const { slug } = await params
  const decodedSlug = decodeURIComponent(slug)
  try {
    const rankingGroup = await getRankingsByDegreeSlug(decodedSlug)

    if (!rankingGroup?.degree) {
      return { title: 'Rankings Not Found' }
    }

    const title = `Top ${rankingGroup.degree.title} Colleges in Nepal`
    const description =
      rankingGroup.description ||
      `Explore ranked colleges offering ${rankingGroup.degree.title} in Nepal. Compare their positions and review each college profile.`

    return {
      title: title,
      description: description,
      alternates: { canonical: `/top-colleges/${slug}` },
      openGraph: {
        title: title,
        description: description,
        url: `https://www.collegepaila.com/top-colleges/${slug}`,
        type: 'website',
        siteName: 'CollegePaila'
      },
      twitter: {
        card: 'summary_large_image',
        title: title,
        description: description
      }
    }
  } catch (error) {
    return { title: 'Top Colleges' }
  }
}

export default async function CollegeRankingDetailPage({ params }) {
  const { slug } = await params
  const decodedSlug = decodeURIComponent(slug)

  const rankingGroup = await getRankingsByDegreeSlug(decodedSlug)

  if (!rankingGroup?.degree || !rankingGroup?.rankings?.length) {
    return (
      <DetailPage>
        <Header />
        <Navbar />
        <DetailContainer className='flex min-h-[70vh] flex-col items-center justify-center py-12 text-center'>
          <EmptyState
            icon={Trophy}
            title='Rankings Not Found'
            description='We could not find top colleges for this degree.'
          />
          <Link href='/' className='btn btn-primary mt-5'>
            Go Back Home
          </Link>
        </DetailContainer>
        <Footer />
      </DetailPage>
    )
  }

  const { degree, description, rankings } = rankingGroup
  const topCollege = rankings.find((ranking) => ranking.college)?.college
  const heroTitle = `Top Colleges for ${degree.title}`

  const sections = [
    { id: 'rankings', label: 'Rankings' },
    description && { id: 'about', label: 'About' },
    rankingGroup.content && { id: 'insights', label: 'Insights' }
  ].filter(Boolean)

  return (
    <DetailPage>
      <Header />
      <Navbar />

      <DetailHero
        backHref='/top-colleges'
        backLabel='Back to Top Colleges'
        eyebrow='College rankings'
        image={degree?.featured_image || degree?.cover_image}
        name={heroTitle}
        badges={<DetailChip tone='brand'>{degree.title}</DetailChip>}
        actions={
          <Link
            href={`/degree/${degree.slug || ''}`}
            className='btn btn-outline'
          >
            View Degree
            <ArrowUpRight className='h-4 w-4' aria-hidden />
          </Link>
        }
        facts={[
          {
            label: 'Colleges ranked',
            value: `${rankings.length} colleges`,
            icon: GraduationCap
          },
          topCollege?.name && {
            label: 'Top ranked',
            value: topCollege.name,
            icon: Trophy
          }
        ].filter(Boolean)}
      />

      <DetailContainer className='space-y-5 pb-16 pt-2 md:space-y-6 md:pt-4'>
        <DetailSubNav items={sections} />

        <DetailSection
          id='rankings'
          eyebrow='Ranking list'
          title='Ranked Colleges'
          action={
            <DetailChip tone='neutral'>{rankings.length} Colleges</DetailChip>
          }
        >
          <div className='space-y-3'>
            {rankings.map((ranking) => {
              const college = ranking.college
              if (!college) return null

              const degreeSlugParam = encodeURIComponent(
                rankingGroup.slug || degree.slug || decodedSlug
              )
              const location = [
                college.collegeAddress?.city,
                college.collegeAddress?.state
              ]
                .filter(Boolean)
                .join(', ')

              return (
                <Link
                  key={ranking.id}
                  href={`/colleges/${college.slug || ''}?from=college-ranking-detail&degreeSlug=${degreeSlugParam}`}
                  className='group block rounded-xl border border-line bg-card p-5 transition-all hover:border-brand/40 hover:shadow-card'
                >
                  <div className='flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-5'>
                    <div
                      className={cn(
                        'grid h-12 w-12 shrink-0 place-items-center rounded-xl border font-display text-lg font-semibold sm:h-14 sm:w-14',
                        ranking.rank <= 3
                          ? 'border-line bg-sand text-brand'
                          : 'border-line bg-card text-muted-foreground'
                      )}
                    >
                      #{ranking.rank}
                    </div>

                    <div className='grid h-14 w-14 shrink-0 place-items-center overflow-hidden rounded-xl border border-line bg-background p-2'>
                      {college.college_logo ? (
                        <div className='relative h-full w-full'>
                          <Image
                            src={college.college_logo}
                            alt={`${college.name} logo`}
                            fill
                            sizes='56px'
                            className='object-contain'
                          />
                        </div>
                      ) : (
                        <Building2
                          className='h-7 w-7 text-muted-foreground'
                          aria-hidden
                        />
                      )}
                    </div>

                    <div className='min-w-0 flex-1'>
                      <h2 className='truncate font-display text-lg font-semibold text-ink transition-colors group-hover:text-brand'>
                        {college.name}
                      </h2>
                      {location ? (
                        <p className='mt-1.5 flex items-center gap-1.5 text-sm text-muted-foreground'>
                          <MapPin
                            className='h-4 w-4 shrink-0 text-brand'
                            aria-hidden
                          />
                          <span className='truncate'>{location}</span>
                        </p>
                      ) : null}
                    </div>

                    <span className='btn btn-outline hidden shrink-0 lg:inline-flex'>
                      Explore
                      <ArrowUpRight className='h-4 w-4' aria-hidden />
                    </span>
                  </div>
                </Link>
              )
            })}
          </div>
        </DetailSection>

        {description ? (
          <DetailSection
            id='about'
            eyebrow='Overview'
            title={`About ${degree.title} rankings`}
          >
            <HTMLRenderer html={description} />
          </DetailSection>
        ) : null}

        {rankingGroup.content ? (
          <DetailSection
            id='insights'
            eyebrow='Insights'
            title='Ranking Insights'
          >
            <HTMLRenderer html={rankingGroup.content} />
          </DetailSection>
        ) : null}
      </DetailContainer>

      <ShareSection title={heroTitle} type='college' />
      <Footer />
    </DetailPage>
  )
}
