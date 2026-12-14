import Image from 'next/image'

const isExpired = (banner) => {
  if (!banner?.date_of_expiry) return false
  return new Date(banner.date_of_expiry) < new Date()
}

const BannerLayout = ({ banners = [], positions = [1, 2, 3] }) => {
  const displayBanners = positions
    .map((position) => {
      const banner = banners.find((item) => item.display_position === position)
      return !banner || isExpired(banner) ? null : banner
    })
    .filter(Boolean)

  if (displayBanners.length === 0) return null

  return (
    <section aria-label='Featured partners' className='py-4 md:py-6'>
      <div className='u-container'>
        <div className='mb-3 flex items-center justify-between gap-4'>
          <p className='text-[12px] font-semibold uppercase tracking-[0.12em] text-muted-foreground'>
            Featured partners
          </p>
          <span className='hidden h-px flex-1 bg-line sm:block' aria-hidden />
        </div>
        <div className='grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 md:gap-4'>
          {displayBanners.map((banner, index) => {
            const image = (
              <Image
                src={banner.banner_image || '/images/collegekhoj-banner.gif'}
                alt={banner.title || 'Featured partner'}
                fill
                unoptimized
                sizes='(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw'
                className='object-contain p-4 transition-transform duration-500 group-hover:scale-[1.02]'
                priority={index === 0}
              />
            )
            const href = banner.website_url?.trim()
            const normalizedHref = href
              ? /^https?:\/\//i.test(href)
                ? href
                : `https://${href}`
              : null
            const className =
              'group relative block aspect-[4/1.2] w-full overflow-hidden rounded-2xl border border-line bg-card shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-brand/30 hover:shadow-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2'

            return normalizedHref ? (
              <a
                key={banner.id || banner.display_position}
                href={normalizedHref}
                target='_blank'
                rel='noopener noreferrer'
                className={className}
                aria-label={`Visit ${banner.title || 'featured partner'}`}
              >
                {image}
              </a>
            ) : (
              <div
                key={banner.id || banner.display_position}
                className={`${className} cursor-default`}
              >
                {image}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default BannerLayout
