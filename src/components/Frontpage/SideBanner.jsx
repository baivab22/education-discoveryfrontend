import Image from 'next/image'

const isExpired = (banner) => {
  if (!banner?.date_of_expiry) return false
  return new Date(banner.date_of_expiry) < new Date()
}

const SideBanner = ({ banners = [], positions = [4, 5, 6, 7] }) => {
  const displayBanners = positions
    .map((position) => {
      const banner = banners.find((b) => b.display_position === position)
      return !banner || isExpired(banner) ? null : banner
    })
    .filter(Boolean)

  if (displayBanners.length === 0) return null

  return (
    <div className='grid grid-cols-2 gap-3 md:grid-cols-1'>
      {displayBanners.map((banner) => {
        const url = banner.website_url?.trim()
        const href = url && (/^https?:\/\//i.test(url) ? url : `https://${url}`)
        const shellClass =
          'group relative block aspect-[400/148] w-full overflow-hidden border border-line bg-card transition-colors hover:border-brand/50 focus-visible:outline-brand'
        const inner = (
          <>
            <Image
              src={banner.banner_image || '/images/collegepaila-banner.gif'}
              alt={banner.title || 'Sponsored partner'}
              fill
              unoptimized
              sizes='(max-width: 768px) 50vw, 260px'
              className='object-contain'
            />
            <span className='absolute inset-0 bg-ink/0 transition-colors duration-300 group-hover:bg-ink/5' />
          </>
        )
        return href ? (
          <a
            href={href}
            target='_blank'
            rel='noopener noreferrer'
            key={banner.id}
            className={shellClass}
          >
            {inner}
          </a>
        ) : (
          <div key={banner.id} className={shellClass}>
            {inner}
          </div>
        )
      })}
    </div>
  )
}

export default SideBanner
