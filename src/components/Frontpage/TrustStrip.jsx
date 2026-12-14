import { GraduationCap } from 'lucide-react'

const institutions = [
  'Tribhuvan University',
  'Kathmandu University',
  'Pokhara University',
  'Purbanchal University',
  'Mid-West University',
  'Nepal Sanskrit University',
  'Lumbini Buddhist University',
  'Far-Western University'
]

const TrustStrip = () => {
  return (
    <section
      aria-label='Universities students explore'
      className='border-y border-line/80 bg-card/60'
    >
      <div className='u-container flex flex-col gap-5 py-5 lg:flex-row lg:items-center lg:gap-8'>
        <p className='flex shrink-0 items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground'>
          <GraduationCap className='h-4 w-4 text-brand' aria-hidden />
          Explore by affiliation
        </p>

        <div className='relative min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)]'>
          <div className='flex w-max animate-marquee items-center gap-8 motion-reduce:animate-none'>
            {[...institutions, ...institutions].map((name, index) => (
              <span
                key={`${name}-${index}`}
                className='whitespace-nowrap font-display text-[15px] font-medium tracking-tight text-ink/45'
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default TrustStrip
