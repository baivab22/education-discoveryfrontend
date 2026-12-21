'use client'
import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { GraduationCap, MapPin, ArrowRight, Building2 } from 'lucide-react'

const AdmissionCard = ({ admis }) => {
  const college = admis?.collegeAdmissionCollege
  const program = admis?.program
  const collegeImage = college?.featured_img || '/images/cover-placeholder.svg'

  const addressObj = college?.collegeAddress || college?.address
  const location = addressObj
    ? [addressObj.street || addressObj.city, addressObj.district]
        .filter(Boolean)
        .join(', ')
    : ''

  const logo = college?.college_logo || '/images/collegepaila-mark.png'

  const rawLevel = college?.institute_level
  let levelArr = rawLevel
  if (typeof rawLevel === 'string') {
    try {
      levelArr = JSON.parse(rawLevel)
    } catch {
      levelArr = null
    }
  }
  const isSchoolInstitute =
    college?.institute_type === 'School' ||
    (Array.isArray(levelArr) && levelArr.includes('School'))

  const profileHref =
    college?.slug != null
      ? isSchoolInstitute
        ? `/schools/${college.slug}`
        : `/colleges/${college.slug}`
      : '#'

  return (
    <article className='group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-card shadow-card transition-all duration-200 hover:-translate-y-1 hover:border-brand/30 hover:shadow-lift'>
      <div className='relative aspect-[16/9] w-full overflow-hidden bg-sand'>
        <Image
          src={collegeImage || '/images/cover-placeholder.svg'}
          alt={program?.title || college?.name || 'Admission'}
          fill
          sizes='(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw'
          className='object-cover transition-transform duration-700 ease-soft group-hover:scale-[1.04]'
        />
        <div className='absolute inset-0 bg-gradient-to-t from-ink/45 via-ink/5 to-transparent opacity-70' />

        <div className='absolute left-3 top-3 z-10 flex gap-2'>
          <span className='rounded-full bg-paper/95 px-3 py-1 text-xs font-semibold text-brand shadow-sm backdrop-blur-sm'>
            Admission open
          </span>
        </div>
      </div>

      <div className='flex min-w-0 flex-1 flex-col p-5'>
        <div className='mb-4 flex items-start gap-3'>
          <div className='relative hidden h-10 w-10 flex-shrink-0 items-center justify-center overflow-hidden border border-line bg-paper sm:flex'>
            <img
              src={logo}
              alt=''
              className='h-full w-full object-contain p-1'
            />
          </div>
          <div className='min-w-0 flex-1'>
            <h3 className='mb-2 line-clamp-2 font-display text-lg font-semibold leading-snug text-ink transition-colors group-hover:text-brand'>
              <Link
                href={`/admission/${admis.id}`}
                className='focus-visible:text-brand'
              >
                {college?.name}
              </Link>
            </h3>
            {location ? (
              <div className='flex items-center gap-1.5 text-sm font-medium text-muted-foreground'>
                <MapPin
                  className='h-3 w-3 flex-shrink-0 text-brand'
                  aria-hidden
                />
                <span className='truncate'>{location}</span>
              </div>
            ) : null}
          </div>
        </div>

        {program?.title && (
          <div className='mb-5 flex flex-wrap gap-1.5'>
            <Link
              href={`/admission/${admis.id}`}
              onClick={(e) => e.stopPropagation()}
              className='inline-flex min-h-10 items-center gap-1.5 whitespace-nowrap rounded-lg border border-line bg-sand px-3 py-2 text-sm font-medium text-ink/80 transition-colors hover:border-brand hover:text-brand'
            >
              <GraduationCap className='h-3 w-3 shrink-0' aria-hidden />
              <span className='line-clamp-1 max-w-[220px]'>
                {program.title}
              </span>
            </Link>
          </div>
        )}

        <div className='mt-auto flex items-center gap-2 border-t border-line pt-4'>
          <Link
            href={`/admission/${admis.id}`}
            onClick={(e) => e.stopPropagation()}
            className='btn btn-primary min-h-11 flex-1'
          >
            View details
            <ArrowRight className='h-3.5 w-3.5' aria-hidden />
          </Link>
          <Link
            href={profileHref}
            onClick={(e) => e.stopPropagation()}
            className='btn btn-ghost min-h-11 flex-1'
          >
            <Building2 className='h-3.5 w-3.5' aria-hidden />
            {isSchoolInstitute ? 'School' : 'College'}
          </Link>
        </div>
      </div>
    </article>
  )
}

export default AdmissionCard
