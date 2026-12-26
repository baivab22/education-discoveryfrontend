import { useEffect, useState } from 'react'

const Banner = () => {
  const [banners, setBanners] = useState([])

  useEffect(() => {
    if (typeof window === 'undefined') return

    async function fetchData() {
      try {
        const response = await fetch(
          `${process.env.baseUrl}/banner?page=1&limit=100`,
          {
            method: 'GET',
            headers: {
              'Content-Type': 'application/json'
            },
            next: { revalidate: 300 }
          }
        )

        if (response.ok) {
          const data = await response.json()
          setBanners(data.items || [])
        } else {
          console.error('Failed to fetch banners:', response.statusText)
          setBanners([])
        }
      } catch (err) {
        console.error('Error loading banners', err)
        setBanners([])
      }
    }

    fetchData()
  }, [])

  const displayBanners = [1, 2, 3].map((position) =>
    banners.find((banner) => banner.display_position === position)
  )

  return (
    <div className='flex flex-col justify-center gap-3 sm:flex-row'>
      {displayBanners.map((banner, index) => (
        <div
          key={index}
          className='w-full overflow-hidden rounded-xl border border-line bg-card sm:w-auto sm:flex-1'
        >
          {banner ? (
            banner.website_url?.trim() ? (
              <a
                href={
                  /^https?:\/\//i.test(banner.website_url.trim())
                    ? banner.website_url.trim()
                    : `https://${banner.website_url.trim()}`
                }
                target='_blank'
                rel='noopener noreferrer'
                className='block h-full'
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={banner.banner_image}
                  onError={(e) => {
                    e.target.src = '/images/collegepaila-banner.gif'
                  }}
                  alt={`Banner ${banner.title}`}
                  className='h-11 w-full object-cover md:h-14 lg:h-16'
                />
              </a>
            ) : (
              <div className='block h-full'>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={banner.banner_image}
                  onError={(e) => {
                    e.target.src = '/images/collegepaila-banner.gif'
                  }}
                  alt={`Banner ${banner.title}`}
                  className='h-11 w-full object-cover md:h-14 lg:h-16'
                />
              </div>
            )
          ) : (
            <div className='flex h-11 w-full items-center justify-center text-xs font-semibold text-muted-foreground md:h-14 lg:h-16'>
              Contact for Ads
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
export default Banner
