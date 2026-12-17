'use client'

import {
  BookOpen,
  Calendar,
  Clock,
  GraduationCap,
  Globe,
  Layers,
  Award
} from 'lucide-react'
import { DetailHero, DetailSection } from '@/ui/organisms/detail'
import HTMLRenderer from '@/ui/HTMLRenderer'

const ImageSection = ({ degree }) => {
  const badges = (
    <>
      {degree?.code ? (
        <span className='inline-flex items-center rounded-full bg-brand/10 px-2.5 py-1 text-[11px] font-semibold text-brand'>
          {degree.code}
        </span>
      ) : null}
      {degree?.programlevel?.title ? (
        <span className='inline-flex items-center rounded-full bg-sand px-2.5 py-1 text-[11px] font-semibold text-muted-foreground'>
          {degree.programlevel.title}
        </span>
      ) : null}
    </>
  )

  const facts = [
    degree?.duration && {
      label: 'Duration',
      value: degree.duration,
      icon: Calendar
    },
    degree?.programfaculty?.title && {
      label: 'Faculty',
      value: degree.programfaculty.title,
      icon: GraduationCap
    },
    degree?.delivery_mode && {
      label: 'Delivery mode',
      value: degree.delivery_mode,
      icon: Clock
    },
    degree?.delivery_type && {
      label: 'Delivery type',
      value: degree.delivery_type,
      icon: Layers
    }
  ].filter(Boolean)

  const quickDetails = [
    { icon: Globe, label: 'Language', value: degree?.language },
    {
      icon: BookOpen,
      label: 'Entrance exam',
      value: degree?.programexam?.title
    },
    {
      icon: Award,
      label: 'Scholarship',
      value: degree?.programscholarship?.name
    },
    { icon: Clock, label: 'Delivery type', value: degree?.delivery_type }
  ].filter((item) => item.value)

  return (
    <>
      <DetailHero
        backHref='/degree'
        backLabel='All degrees'
        eyebrow='Degree profile'
        image={
          degree?.cover_image ||
          degree?.featured_image ||
          '/images/degreeHero.webp'
        }
        imageAlt={degree?.title || 'Degree'}
        name={degree?.title}
        badges={badges}
        facts={facts}
      >
        {degree?.description ? (
          <p className='mt-5 max-w-3xl text-sm leading-7 text-muted-foreground sm:text-base'>
            {degree.description}
          </p>
        ) : null}
      </DetailHero>

      <div className='u-container w-full pb-2 pt-2 md:pt-4'>
        <div className='space-y-5 md:space-y-6'>
          {degree?.learning_outcomes ? (
            <DetailSection
              id='learning-outcomes'
              eyebrow='What you will learn'
              title='Learning outcomes'
            >
              {degree?.description &&
              !String(degree?.learning_outcomes || '').includes(
                degree.description
              ) ? (
                <p className='mb-5 text-base leading-7 text-muted-foreground'>
                  {degree.description}
                </p>
              ) : null}
              <HTMLRenderer html={degree.learning_outcomes} />
            </DetailSection>
          ) : null}

          {degree?.careers || degree?.eligibility_criteria ? (
            <div className='grid gap-5 md:grid-cols-2'>
              {degree?.careers ? (
                <DetailSection
                  id='careers'
                  eyebrow='After graduation'
                  title='Career opportunities'
                >
                  <p className='text-sm leading-7 text-muted-foreground sm:text-base'>
                    {degree.careers}
                  </p>
                </DetailSection>
              ) : null}
              {degree?.eligibility_criteria ? (
                <DetailSection
                  id='eligibility'
                  eyebrow='Requirements'
                  title='Eligibility criteria'
                >
                  <p className='text-sm leading-7 text-muted-foreground sm:text-base'>
                    {degree.eligibility_criteria}
                  </p>
                </DetailSection>
              ) : null}
            </div>
          ) : null}

          {quickDetails.length > 0 ? (
            <DetailSection
              id='quick-details'
              eyebrow='At a glance'
              title='Quick details'
            >
              <div className='grid grid-cols-1 gap-3 sm:grid-cols-2'>
                {quickDetails.map((item) => (
                  <div
                    key={item.label}
                    className='flex items-start gap-3 rounded-xl border border-line bg-background p-4'
                  >
                    <div className='grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-brand/10 text-brand'>
                      <item.icon className='h-4 w-4' aria-hidden />
                    </div>
                    <div>
                      <p className='text-[11px] font-semibold uppercase tracking-[0.1em] text-muted-foreground'>
                        {item.label}
                      </p>
                      <p className='mt-1 text-sm font-semibold text-ink'>
                        {item.value}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </DetailSection>
          ) : null}
        </div>
      </div>
    </>
  )
}

export default ImageSection
