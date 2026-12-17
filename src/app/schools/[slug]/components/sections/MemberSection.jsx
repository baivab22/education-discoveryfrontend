'use client'

import { Briefcase, Phone, User } from 'lucide-react'

const MemberSection = ({ validMembers }) => {
  if (!validMembers || validMembers.length === 0) return null

  return (
    <section className='border border-line bg-card p-5 sm:p-7'>
      <p className='eyebrow'>People</p>
      <h2 className='mt-2 font-display text-xl font-semibold tracking-[-0.025em] text-ink sm:text-2xl'>
        Our team
      </h2>

      <div className='mt-5 grid gap-3 sm:grid-cols-2'>
        {validMembers.map((member, index) => (
          <article
            key={index}
            className='border border-line bg-paper p-4 sm:p-5'
          >
            <div className='flex items-center gap-4 border-b border-line pb-4'>
              <div className='grid h-16 w-16 shrink-0 place-items-center rounded-xl border border-line bg-card text-brand'>
                {member.image_url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={member.image_url}
                    alt={member.name || 'Team member'}
                    loading='lazy'
                    className='h-full w-full object-cover'
                  />
                ) : (
                  <User className='h-7 w-7' aria-hidden />
                )}
              </div>
              {member.name?.trim() && (
                <h3 className='text-base font-semibold leading-snug text-ink'>
                  {member.name}
                </h3>
              )}
            </div>

            <div className='mt-4 space-y-3 text-sm'>
              {member.role?.trim() && (
                <p className='flex items-start gap-3'>
                  <Briefcase
                    className='mt-0.5 h-4 w-4 shrink-0 text-brand'
                    aria-hidden
                  />
                  <span className='text-muted-foreground'>
                    <span className='font-semibold uppercase tracking-[0.08em]'>
                      Role:{' '}
                    </span>
                    {member.role}
                  </span>
                </p>
              )}
              {member.contact_number?.trim() && (
                <a
                  href={`tel:${member.contact_number}`}
                  className='flex items-start gap-3 text-muted-foreground transition-colors hover:text-brand'
                >
                  <Phone
                    className='mt-0.5 h-4 w-4 shrink-0 text-brand'
                    aria-hidden
                  />
                  <span>{member.contact_number}</span>
                </a>
              )}
              {member.description?.trim() && (
                <p className='border-t border-line pt-3 italic leading-6 text-muted-foreground'>
                  “{member.description}”
                </p>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default MemberSection
