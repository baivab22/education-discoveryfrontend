'use client'

import { motion } from 'framer-motion'

const FacilityIcon = ({ icon, title }) => {
  if (!icon) return null
  const isUrl =
    typeof icon === 'string' &&
    (icon.startsWith('http') || icon.startsWith('/'))

  if (isUrl) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={icon}
        alt={title || 'Facility'}
        className='h-full w-full object-contain'
        onError={(event) => {
          event.currentTarget.style.display = 'none'
        }}
      />
    )
  }
  return <span className='text-brand'>{icon}</span>
}

const FacilitySection = ({ college }) => {
  if (!college?.facilities || college.facilities.length === 0) return null

  return (
    <section className='border border-line bg-card p-5 sm:p-7'>
      <p className='eyebrow'>Campus life</p>
      <h2 className='mt-2 font-display text-xl font-semibold tracking-[-0.025em] text-ink sm:text-2xl'>
        School facilities
      </h2>

      <div className='mt-5 grid grid-cols-2 gap-3 sm:gap-4'>
        {college.facilities.map((item, index) => (
          <motion.article
            key={item.id || index}
            initial='initial'
            whileHover='hover'
            className='group relative min-h-[150px] overflow-hidden border border-line bg-paper p-4 sm:p-5'
          >
            <div className='flex h-12 w-12 items-center justify-center border border-line bg-card p-2.5'>
              <FacilityIcon icon={item?.icon} title={item?.title} />
            </div>
            <h3 className='mt-3 text-sm font-semibold leading-snug text-ink sm:text-base'>
              {item?.title}
            </h3>
            <p className='mt-2 line-clamp-4 text-sm leading-6 text-muted-foreground'>
              {item?.description}
            </p>

            <motion.div
              className='absolute inset-0 flex flex-col justify-center bg-card/95 p-5'
              variants={{
                initial: { y: '100%', opacity: 0 },
                hover: { y: 0, opacity: 1 }
              }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
            >
              <p className='text-xs font-semibold uppercase tracking-[0.12em] text-brand'>
                {item?.title}
              </p>
              <p className='mt-3 overflow-y-auto text-sm leading-6 text-muted-foreground'>
                {item?.description}
              </p>
            </motion.div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}

export default FacilitySection
