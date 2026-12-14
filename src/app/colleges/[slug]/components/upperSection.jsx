'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
  ArrowLeft,
  ArrowUpRight,
  BadgeCheck,
  Building2,
  Download,
  GitCompareArrows,
  Globe2,
  MapPin,
  Phone
} from 'lucide-react'
import { ThemeSelect } from '@/ui/shadcn/ThemeSelect'
import UniversityRankings from '@/components/UniversityRankings'

const ImageSection = ({
  college,
  fromCollegeRankings = false,
  collegeRankingDegreeSlug = null
}) => {
  const router = useRouter()
  const programs = Array.isArray(college?.collegePrograms)
    ? college.collegePrograms
    : []
  const address = college?.collegeAddress || {}
  const contacts = college?.collegeContacts || []
  const location = [address.city, address.district, address.country]
    .filter(Boolean)
    .join(', ')
  const backHref = collegeRankingDegreeSlug
    ? `/top-colleges/${encodeURIComponent(collegeRankingDegreeSlug)}`
    : fromCollegeRankings
      ? '/#college-rankings'
      : '/colleges'
  const backLabel =
    collegeRankingDegreeSlug || fromCollegeRankings
      ? 'College rankings'
      : 'All colleges'

  const facts = [
    college?.universities?.length > 0 && {
      label: 'Affiliated with',
      value: college.universities
        .map((university) => university.fullname || university.name)
        .filter(Boolean)
        .join(', '),
      icon: Building2
    },
    location && { label: 'Campus location', value: location, icon: MapPin },
    contacts[0]?.contact_number && {
      label: 'Contact',
      value: contacts[0].contact_number,
      href: `tel:${contacts[0].contact_number}`,
      icon: Phone
    },
    college?.website_url && {
      label: 'Official website',
      value: college.website_url.replace(/^https?:\/\/(www\.)?/i, ''),
      href: /^https?:\/\//i.test(college.website_url)
        ? college.website_url
        : `https://${college.website_url}`,
      external: true,
      icon: Globe2
    }
  ].filter(Boolean)

  return (
    <section className='u-container w-full pb-8 pt-5 md:pb-10 md:pt-7'>
      <Link
        href={backHref}
        className='mb-4 inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-muted-foreground transition-colors hover:text-brand'
      >
        <ArrowLeft className='h-4 w-4' aria-hidden />
        {backLabel}
      </Link>

      <div className='relative h-[210px] overflow-hidden bg-ink sm:h-[280px] lg:h-[360px]'>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={college?.featured_img || '/images/degreeHero.webp'}
          alt={`${college?.name || 'College'} campus`}
          className='h-full w-full object-cover'
          onError={(event) => {
            event.currentTarget.src = '/images/degreeHero.webp'
          }}
        />
        <div className='pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/65 via-ink/10 to-transparent' />
        <p className='absolute bottom-5 left-5 text-xs font-semibold uppercase tracking-[0.16em] text-white/90 sm:bottom-7 sm:left-8'>
          College profile
        </p>
      </div>

      <div className='relative z-10 mx-3 -mt-4 border border-line bg-card p-4 sm:mx-6 sm:-mt-8 sm:p-6 lg:mx-10 lg:flex lg:items-center lg:gap-6 lg:px-8 lg:py-7'>
        <div className='flex min-w-0 flex-1 items-center gap-4 sm:gap-5'>
          <div className='relative grid h-[72px] w-[72px] shrink-0 place-items-center border border-line bg-card p-2 sm:h-24 sm:w-24'>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={college?.college_logo || '/images/collegekhoj-mark.png'}
              alt={`${college?.name || 'College'} logo`}
              className='h-full w-full object-contain'
            />
          </div>

          <div className='min-w-0'>
            <div className='flex flex-wrap items-center gap-x-2 gap-y-1'>
              <h1 className='font-display text-xl font-semibold leading-tight tracking-[-0.035em] text-ink sm:text-2xl lg:text-3xl'>
                {college?.name}
              </h1>
              {college?.is_verified && (
                <span className='inline-flex items-center gap-1 rounded-full bg-brand/10 px-2.5 py-1 text-[11px] font-semibold text-brand'>
                  <BadgeCheck className='h-3.5 w-3.5' aria-hidden />
                  Verified
                </span>
              )}
            </div>
            {college?.universities?.length > 0 && (
              <UniversityRankings
                universities={college.universities}
                className='mt-1.5'
              />
            )}
            {location && (
              <p className='mt-2 flex items-center gap-1.5 text-sm text-muted-foreground'>
                <MapPin className='h-4 w-4 shrink-0 text-brand' aria-hidden />
                <span className='truncate'>{location}</span>
              </p>
            )}
          </div>
        </div>

        <div className='mt-5 flex flex-wrap gap-2.5 lg:mt-0 lg:shrink-0'>
          <Link
            href={`/colleges/apply/${college?.slug || ''}`}
            className='btn btn-primary min-h-11 flex-1 px-4 sm:flex-none'
          >
            Enquire now <ArrowUpRight className='h-4 w-4' aria-hidden />
          </Link>

          {college?.college_broucher && (
            <a
              href={college.college_broucher}
              target='_blank'
              rel='noopener noreferrer'
              className='btn btn-outline min-h-11 flex-1 px-4 sm:flex-none'
            >
              <Download className='h-4 w-4' aria-hidden />
              Brochure
            </a>
          )}

          {programs.length > 0 && (
            <div className='w-full sm:w-auto'>
              <ThemeSelect
                icon={GitCompareArrows}
                placeholder='Compare a program'
                triggerClassName='!h-11 !rounded-none !border !border-line !bg-card !font-semibold !text-ink !shadow-none hover:!border-brand hover:!shadow-none'
                dropdownClassName='left-0 right-0 w-full min-w-0 sm:min-w-[220px] sm:left-auto sm:right-0 sm:w-auto'
                options={programs.map((item) => ({
                  value: item?.program?.slug || '',
                  label: item?.program?.title || 'Program'
                }))}
                onChange={(slug) => {
                  if (slug) {
                    router.push(
                      `/colleges/compare?slugs=${encodeURIComponent(college?.slug || '')}&program=${encodeURIComponent(slug)}`
                    )
                  }
                }}
              />
            </div>
          )}
        </div>
      </div>

      {facts.length > 0 && (
        <dl className='mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4'>
          {facts.map((fact) => {
            const Icon = fact.icon

            return (
              <div
                key={fact.label}
                className='min-w-0 border border-line bg-card p-4 sm:p-5'
              >
                <dt className='flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-muted-foreground'>
                  <Icon className='h-4 w-4 shrink-0 text-brand' aria-hidden />
                  {fact.label}
                </dt>
                <dd className='mt-2 break-words text-sm font-medium leading-5 text-ink'>
                  {fact.href ? (
                    <a
                      href={fact.href}
                      target={fact.external ? '_blank' : undefined}
                      rel={fact.external ? 'noopener noreferrer' : undefined}
                      className='transition-colors hover:text-brand'
                    >
                      {fact.value}
                    </a>
                  ) : (
                    fact.value
                  )}
                </dd>
              </div>
            )
          })}
        </dl>
      )}
    </section>
  )
}

export default ImageSection
