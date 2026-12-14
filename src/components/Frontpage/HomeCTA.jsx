import Link from 'next/link'
import {
  ArrowRight,
  CheckCircle2,
  MessageSquare,
  Phone,
  Scale
} from 'lucide-react'

const points = [
  'Free, unbiased college shortlisting',
  'Guidance on fees, eligibility, and deadlines',
  'Support for both Nepal and abroad options'
]

const HomeCTA = () => (
  <div className='panel-dark relative overflow-hidden rounded-[2rem] px-6 py-10 shadow-panel sm:px-10 sm:py-12 lg:px-14'>
    <span
      aria-hidden
      className='pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border border-white/10'
    />
    <span
      aria-hidden
      className='pointer-events-none absolute -bottom-32 -left-16 h-80 w-80 rounded-full border border-white/8'
    />

    <div className='relative grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr]'>
      <div>
        <p className='inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-marigold'>
          <MessageSquare className='h-3.5 w-3.5' aria-hidden />
          Free counselling
        </p>
        <h2 className='mt-4 max-w-[24ch] font-display text-[clamp(1.8rem,3.4vw,2.8rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-paper'>
          Not sure where to start? Talk to someone who knows.
        </h2>
        <p className='mt-3 max-w-xl text-[15px] leading-7 text-paper/70'>
          Our counsellors help students shortlist colleges, understand fees, and
          plan applications — without the pressure.
        </p>

        <ul className='mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-1'>
          {points.map((point) => (
            <li
              key={point}
              className='flex items-center gap-2 text-[13.5px] text-paper/80'
            >
              <CheckCircle2 className='h-4 w-4 shrink-0 text-marigold' aria-hidden />
              {point}
            </li>
          ))}
        </ul>
      </div>

      <div className='flex flex-col gap-3'>
        <Link
          href='/contact'
          className='btn btn-accent btn-lg w-full justify-between rounded-2xl'
        >
          Book a free session
          <ArrowRight className='h-4 w-4' aria-hidden />
        </Link>
        <a
          href='tel:+9779840747576'
          className='btn btn-lg w-full justify-between rounded-2xl border border-white/20 bg-white/5 text-paper transition-colors hover:bg-white/10'
        >
          <span className='inline-flex items-center gap-2'>
            <Phone className='h-4 w-4 text-marigold' aria-hidden />
            +977 984 074 7576
          </span>
          <span className='text-[11px] font-medium uppercase tracking-wide text-paper/50'>
            Call
          </span>
        </a>
        <Link
          href='/colleges/compare'
          className='btn btn-lg w-full justify-between rounded-2xl border border-white/15 bg-transparent text-paper/80 transition-colors hover:border-white/30 hover:text-paper'
        >
          <span className='inline-flex items-center gap-2'>
            <Scale className='h-4 w-4' aria-hidden />
            Compare colleges
          </span>
          <ArrowRight className='h-4 w-4' aria-hidden />
        </Link>
        <p className='text-center text-[11.5px] text-paper/45'>
          Free to explore. No sign-up needed.
        </p>
      </div>
    </div>
  </div>
)

export default HomeCTA
