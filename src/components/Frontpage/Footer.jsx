'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { FaFacebook, FaInstagram } from 'react-icons/fa6'
import { TiSocialLinkedinCircular } from 'react-icons/ti'
import { PiXLogoLight } from 'react-icons/pi'
import {
  ArrowRight,
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
  Send
} from 'lucide-react'

import { getSiteConfig } from '@/app/actions/siteConfigActions'
import {
  footerCompany,
  footerDiscover,
  footerExplore,
  footerUpdates
} from '@/components/layout/nav-config'

const columns = [
  { title: 'Explore', links: footerExplore },
  { title: 'Discover', links: footerDiscover },
  { title: 'Updates', links: footerUpdates },
  { title: 'Company', links: footerCompany }
]

// Site config rarely changes: fetch it once per browser session instead of
// firing two server-action requests on every page load/navigation.
let footerConfigPromise = null
const getCachedFooterConfig = () => {
  if (!footerConfigPromise) {
    footerConfigPromise = getSiteConfig({
      types:
        'social_facebook,social_instagram,social_linkedin,social_twitter,contact_phone,contact_email,contact_address'
    }).catch((error) => {
      footerConfigPromise = null
      throw error
    })
  }
  return footerConfigPromise
}

const Footer = () => {
  const [socialLinks, setSocialLinks] = useState({})
  const [contactInfo, setContactInfo] = useState({
    phone: '',
    email: '',
    address: ''
  })

  useEffect(() => {
    let active = true
    getCachedFooterConfig()
      .then((res) => {
        if (!active || !Array.isArray(res?.items)) return
        const links = {}
        const info = { phone: '', email: '', address: '' }
        res.items.forEach((item) => {
          if (item.type?.startsWith('social_')) links[item.type] = item.value
          if (item.type === 'contact_phone') info.phone = item.value
          if (item.type === 'contact_email') info.email = item.value
          if (item.type === 'contact_address') info.address = item.value
        })
        setSocialLinks(links)
        setContactInfo(info)
      })
      .catch((e) => console.error('Footer: Error fetching site config:', e))
    return () => {
      active = false
    }
  }, [])

  const socials = [
    {
      key: 'social_facebook',
      label: 'Facebook',
      icon: <FaFacebook className='h-4 w-4' />
    },
    {
      key: 'social_instagram',
      label: 'Instagram',
      icon: <FaInstagram className='h-4 w-4' />
    },
    {
      key: 'social_linkedin',
      label: 'LinkedIn',
      icon: <TiSocialLinkedinCircular className='h-5 w-5' />
    },
    {
      key: 'social_twitter',
      label: 'X',
      icon: <PiXLogoLight className='h-4 w-4' />
    }
  ]

  const linkClass =
    'text-[14px] leading-7 text-muted-foreground transition-colors hover:text-brand'

  return (
    <footer className='relative overflow-hidden border-t border-line bg-sand/40 pb-16 lg:pb-0'>
      <div className='u-container pt-14 md:pt-20'>
        <div className='grid gap-12 lg:grid-cols-[1.15fr_1.85fr] lg:gap-16'>
          {/* Brand + newsletter */}
          <div>
            <Link href='/' className='inline-flex' aria-label='CollegePaila home'>
              <Image
                src='/images/collegepailalogo.png'
                width={1728}
                height={576}
                alt='CollegePaila'
                className='h-16 w-auto object-contain'
              />
            </Link>
            <p className='mt-5 max-w-sm text-[15px] leading-7 text-muted-foreground'>
              Nepal&apos;s education directory — built to help students find the
              right college, compare programs, and move forward with confidence.
            </p>

            <div className='mt-6 rounded-2xl border border-line bg-card p-4 shadow-card'>
              <p className='font-display text-[17px] font-semibold text-ink'>
                Get the weekly brief
              </p>
              <p className='mt-1 text-[13px] leading-6 text-muted-foreground'>
                Admission dates, scholarships, and exam notices in one email.
              </p>
              <form className='mt-3 flex items-center gap-2 rounded-xl border border-line bg-background p-1 focus-within:border-brand/50'>
                <label htmlFor='footer-email' className='sr-only'>
                  Email address
                </label>
                <input
                  id='footer-email'
                  type='email'
                  placeholder='you@example.com'
                  className='min-w-0 flex-1 bg-transparent px-2.5 py-2 text-sm text-ink outline-none placeholder:text-muted-foreground'
                />
                <button
                  type='submit'
                  className='inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg bg-brand px-3 text-[13px] font-semibold text-primary-foreground transition-colors hover:bg-brand-dark'
                >
                  Join
                  <Send className='h-3.5 w-3.5' aria-hidden />
                </button>
              </form>
            </div>

            <div className='mt-5 flex items-center gap-2'>
              {socials.map((social) =>
                socialLinks[social.key] ? (
                  <a
                    key={social.key}
                    href={socialLinks[social.key]}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-card text-ink/70 transition-colors hover:border-brand/35 hover:text-brand'
                    aria-label={social.label}
                  >
                    {social.icon}
                  </a>
                ) : null
              )}
            </div>
          </div>

          {/* Link columns */}
          <div>
            <div className='hidden grid-cols-2 gap-8 sm:grid sm:grid-cols-4'>
              {columns.map((column) => (
                <div key={column.title}>
                  <h3 className='text-[11px] font-bold uppercase tracking-[0.14em] text-ink'>
                    {column.title}
                  </h3>
                  <ul className='mt-4 space-y-2'>
                    {column.links.map((link) => (
                      <li key={link.href}>
                        <Link href={link.href} className={linkClass}>
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Mobile accordion */}
            <div className='divide-y divide-line border-y border-line sm:hidden'>
              {columns.map((column) => (
                <details key={column.title} className='group py-1'>
                  <summary className='flex cursor-pointer list-none items-center justify-between py-3.5 text-[15px] font-semibold text-ink [&::-webkit-details-marker]:hidden'>
                    {column.title}
                    <ArrowRight className='h-4 w-4 text-muted-foreground transition-transform group-open:rotate-90' />
                  </summary>
                  <ul className='space-y-1.5 pb-3'>
                    {column.links.map((link) => (
                      <li key={link.href}>
                        <Link href={link.href} className={linkClass}>
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </details>
              ))}
            </div>

            <div className='mt-8 grid gap-4 rounded-2xl border border-line bg-card p-5 shadow-card sm:grid-cols-3'>
              <div className='flex items-start gap-3'>
                <span className='inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sand text-brand'>
                  <MapPin className='h-4 w-4' aria-hidden />
                </span>
                <div>
                  <p className='text-[11px] font-bold uppercase tracking-[0.12em] text-muted-foreground'>
                    Visit
                  </p>
                  <p className='mt-1 text-[13.5px] leading-6 text-ink/80'>
                    {contactInfo.address || 'Putalisadak, Kathmandu'}
                  </p>
                </div>
              </div>
              <div className='flex items-start gap-3'>
                <span className='inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sand text-brand'>
                  <Phone className='h-4 w-4' aria-hidden />
                </span>
                <div>
                  <p className='text-[11px] font-bold uppercase tracking-[0.12em] text-muted-foreground'>
                    Call
                  </p>
                  <a
                    href={`tel:${contactInfo.phone || '+9779867072373'}`}
                    className='mt-1 block text-[13.5px] leading-6 text-ink/80 transition-colors hover:text-brand'
                  >
                    {contactInfo.phone || '+977 9867072373'}
                  </a>
                </div>
              </div>
              <div className='flex items-start gap-3'>
                <span className='inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sand text-brand'>
                  <Mail className='h-4 w-4' aria-hidden />
                </span>
                <div>
                  <p className='text-[11px] font-bold uppercase tracking-[0.12em] text-muted-foreground'>
                    Email
                  </p>
                  <a
                    href={`mailto:${contactInfo.email || 'info@collegepaila.com'}`}
                    className='mt-1 block text-[13.5px] leading-6 text-ink/80 transition-colors hover:text-brand'
                  >
                    {contactInfo.email || 'info@kuncollege.com'}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className='mt-12 flex flex-col gap-4 border-t border-line py-6 text-[13px] text-muted-foreground md:flex-row md:items-center md:justify-between'>
          <p>
            © {new Date().getFullYear()} CollegePaila · kuncollege.com. All rights
            reserved.
          </p>
          <div className='flex flex-wrap items-center gap-x-6 gap-y-2'>
            <Link href='/disclaimer' className='transition-colors hover:text-brand'>
              Disclaimer
            </Link>
            <Link
              href='/privacy-policy'
              className='transition-colors hover:text-brand'
            >
              Privacy
            </Link>
            <Link
              href='/contact'
              className='inline-flex items-center gap-1.5 font-semibold text-ink transition-colors hover:text-brand'
            >
              Talk to us
              <ArrowUpRight className='h-3.5 w-3.5' aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
