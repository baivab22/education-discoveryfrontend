import { Building2 } from 'lucide-react'

const isImageUrl = (value) =>
  typeof value === 'string' &&
  (value.startsWith('http://') ||
    value.startsWith('https://') ||
    value.startsWith('/'))

const FacilityIcon = ({ icon, title }) => {
  if (!icon) return <Building2 className='h-5 w-5' aria-hidden />

  if (isImageUrl(icon)) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={icon}
        alt={title || ''}
        className='h-full w-full object-contain'
      />
    )
  }

  return <span aria-hidden>{icon}</span>
}

const FacilitySection = ({ college }) => {
  if (!college?.facilities?.length) return null

  return (
    <section className='border border-line bg-card p-5 sm:p-7'>
      <p className='eyebrow'>Campus life</p>
      <h2 className='mt-2 font-display text-xl font-semibold tracking-[-0.025em] text-ink sm:text-2xl'>
        Facilities
      </h2>

      <ul className='mt-5 grid gap-3 sm:grid-cols-2'>
        {college.facilities.map((item, index) => (
          <li
            key={item.id || item.title || index}
            className='flex min-w-0 items-start gap-4 border border-line bg-paper p-4 sm:p-5'
          >
            <span className='grid h-11 w-11 shrink-0 place-items-center border border-line bg-card p-2 text-brand'>
              <FacilityIcon icon={item?.icon} title={item?.title} />
            </span>
            <span className='min-w-0'>
              <span className='block font-semibold leading-5 text-ink'>
                {item?.title || 'Campus facility'}
              </span>
              {item?.description && (
                <span className='mt-1.5 block text-sm leading-6 text-muted-foreground'>
                  {item.description}
                </span>
              )}
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default FacilitySection
