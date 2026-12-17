'use client'

import { useState } from 'react'
import { BriefcaseBusiness, Phone, UserRound } from 'lucide-react'
import { DetailSection } from '@/ui/organisms/detail'
import ImageLightbox from '@/ui/molecules/image-lightbox'

const MemberSection = ({ validMembers }) => {
  const [selectedImage, setSelectedImage] = useState(null)

  if (!validMembers || validMembers.length === 0) return null

  return (
    <DetailSection eyebrow='People' title='College team'>
      <div className='grid gap-3 sm:grid-cols-2'>
        {validMembers.map((member, index) => (
          <article
            key={index}
            className='min-w-0 rounded-xl border border-line bg-paper p-4 transition-colors hover:border-brand/40 sm:p-5'
          >
            <div className='mb-4 flex items-center gap-4 border-b border-line pb-4'>
              {member.image_url ? (
                <button
                  type='button'
                  aria-label={`View ${member.name || 'team member'} photo`}
                  className='h-16 w-16 shrink-0 rounded-lg border border-line bg-card p-1 transition-colors hover:border-brand'
                  onClick={() =>
                    setSelectedImage({
                      src: member.image_url,
                      alt: member.name
                    })
                  }
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={member.image_url}
                    alt=''
                    className='h-full w-full rounded object-cover'
                    width={64}
                    height={64}
                  />
                </button>
              ) : (
                <div className='grid h-16 w-16 shrink-0 place-items-center rounded-lg border border-line bg-card text-brand'>
                  <UserRound className='h-6 w-6' aria-hidden />
                </div>
              )}
              {member.name?.trim() ? (
                <h3 className='text-base font-semibold leading-snug text-ink'>
                  {member.name}
                </h3>
              ) : null}
            </div>

            <div className='space-y-4'>
              {member.role?.trim() ? (
                <div className='flex items-start gap-3'>
                  <div className='mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-line bg-card text-muted-foreground'>
                    <BriefcaseBusiness className='h-3.5 w-3.5' aria-hidden />
                  </div>
                  <div>
                    <p className='text-[11px] font-semibold uppercase tracking-[0.1em] text-muted-foreground'>
                      Role
                    </p>
                    <p className='text-sm font-medium text-ink'>
                      {member.role}
                    </p>
                  </div>
                </div>
              ) : null}

              {member.contact_number?.trim() ? (
                <div className='flex items-start gap-3'>
                  <div className='mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-line bg-card text-brand'>
                    <Phone className='h-3.5 w-3.5' aria-hidden />
                  </div>
                  <div>
                    <p className='text-[11px] font-semibold uppercase tracking-[0.1em] text-muted-foreground'>
                      Contact
                    </p>
                    <a
                      href={`tel:${member.contact_number}`}
                      className='text-sm font-semibold text-brand underline-offset-4 hover:underline'
                    >
                      {member.contact_number}
                    </a>
                  </div>
                </div>
              ) : null}

              {member.description?.trim() ? (
                <div className='border-t border-line pt-4'>
                  <p className='text-sm leading-relaxed text-muted-foreground'>
                    “{member.description}”
                  </p>
                </div>
              ) : null}
            </div>
          </article>
        ))}
      </div>

      <ImageLightbox
        isOpen={!!selectedImage}
        onClose={() => setSelectedImage(null)}
        imageUrl={selectedImage?.src}
        altText={selectedImage?.alt}
      />
    </DetailSection>
  )
}

export default MemberSection
