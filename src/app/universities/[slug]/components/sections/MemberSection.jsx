'use client'

import { Briefcase, Mail, Phone, User } from 'lucide-react'

const MemberSection = ({ university }) => {
  const members = Array.isArray(university?.members)
    ? university.members.filter(
        ({ name, role, phone, email }) =>
          name?.trim() || role?.trim() || phone?.trim() || email?.trim()
      )
    : []

  if (members.length === 0) return null

  return (
    <section className='border border-line bg-card p-5 sm:p-7'>
      <p className='eyebrow'>People</p>
      <h2 className='mt-2 font-display text-xl font-semibold tracking-[-0.025em] text-ink sm:text-2xl'>
        University leadership
      </h2>

      <div className='mt-5 grid gap-3 sm:grid-cols-2'>
        {members.map((member, idx) => (
          <article
            key={member.id || idx}
            className='min-w-0 border border-line bg-paper p-4 sm:p-5'
          >
            <div className='flex items-center gap-4 border-b border-line pb-4'>
              <div className='grid h-14 w-14 shrink-0 place-items-center rounded-xl border border-line bg-card text-brand'>
                <User className='h-6 w-6' aria-hidden />
              </div>
              <div className='min-w-0'>
                <h3 className='text-base font-semibold leading-snug text-ink'>
                  {member?.salutation ? `${member.salutation}. ` : ''}
                  {member?.name || 'Team member'}
                </h3>
                {member?.role && (
                  <p className='mt-1 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-muted-foreground'>
                    <Briefcase className='h-3.5 w-3.5 text-brand' aria-hidden />
                    {member.role}
                  </p>
                )}
              </div>
            </div>

            <div className='mt-4 space-y-2 text-sm'>
              {member?.phone && (
                <a
                  href={`tel:${member.phone}`}
                  className='flex items-center gap-2 text-muted-foreground transition-colors hover:text-brand'
                >
                  <Phone className='h-4 w-4 shrink-0 text-brand' aria-hidden />
                  <span className='truncate'>{member.phone}</span>
                </a>
              )}
              {member?.email && (
                <a
                  href={`mailto:${member.email}`}
                  className='flex items-center gap-2 text-muted-foreground transition-colors hover:text-brand'
                >
                  <Mail className='h-4 w-4 shrink-0 text-brand' aria-hidden />
                  <span className='truncate'>{member.email}</span>
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default MemberSection
