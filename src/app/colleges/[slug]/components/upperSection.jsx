'use client'

import { useRouter } from 'next/navigation'
import Link from 'next/link'
import {
  ArrowUpRight,
  Building2,
  Download,
  GitCompareArrows,
  Globe2,
  MapPin,
  Phone
} from 'lucide-react'
import { ThemeSelect } from '@/ui/shadcn/ThemeSelect'
import UniversityRankings from '@/components/UniversityRankings'
import { DetailHero } from '@/ui/organisms/detail'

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

  const actions = (
    <>
      <Link
        href={`/colleges/apply/${college?.slug || ''}`}
        className='btn btn-primary min-h-11 flex-1 px-4 sm:flex-none'
      >
        Enquire now <ArrowUpRight className='h-4 w-4' aria-hidden />
      </Link>

      {college?.college_broucher ? (
        <a
          href={college.college_broucher}
          target='_blank'
          rel='noopener noreferrer'
          className='btn btn-outline min-h-11 flex-1 px-4 sm:flex-none'
        >
          <Download className='h-4 w-4' aria-hidden />
          Brochure
        </a>
      ) : null}

      {programs.length > 0 ? (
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
      ) : null}
    </>
  )

  return (
    <DetailHero
      backHref={backHref}
      backLabel={backLabel}
      eyebrow='College profile'
      image={college?.featured_img}
      imageAlt={`${college?.name || 'College'} campus`}
      logo={college?.college_logo || '/images/collegepaila-mark.png'}
      name={college?.name}
      verified={college?.is_verified}
      subtitle={location}
      badges={
        college?.universities?.length > 0 ? (
          <UniversityRankings
            universities={college.universities}
            className='mt-0'
          />
        ) : null
      }
      actions={actions}
      facts={facts}
    />
  )
}

export default ImageSection
