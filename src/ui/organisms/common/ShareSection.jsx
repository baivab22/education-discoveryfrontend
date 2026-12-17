'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, Copy, Share2 } from 'lucide-react'
import { useToast } from '@/hooks/use-toast'

const ShareSection = ({ title, type = 'item', isVisible = true }) => {
  const { toast } = useToast()
  const [copied, setCopied] = useState(false)
  const kind = String(type || 'item').toLowerCase()
  const shareTitle = `Check out ${title || `this ${kind}`} on KunCollege`

  const handleFacebookShare = () => {
    const url = window.location.href
    window.open(
      `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}&quote=${encodeURIComponent(shareTitle)}`,
      'facebook-share-dialog',
      'width=626,height=436'
    )
  }

  const handleTwitterShare = () => {
    const url = window.location.href
    window.open(
      `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(shareTitle)}`,
      'twitter-share-dialog',
      'width=550,height=420'
    )
  }

  const handleLinkedInShare = () => {
    const url = window.location.href
    window.open(
      `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
      'linkedin-share-dialog',
      'width=550,height=420'
    )
  }

  const handleCopyLink = () => {
    const url = window.location.href
    navigator.clipboard.writeText(`${shareTitle}\n${url}`)
    setCopied(true)
    toast({ title: 'Copied', description: 'Link copied to clipboard!' })
    setTimeout(() => setCopied(false), 2000)
  }

  const shareItems = [
    { name: 'Facebook', icon: '/images/fb.png', onClick: handleFacebookShare },
    {
      name: 'Twitter',
      icon: '/images/twitter.png',
      onClick: handleTwitterShare
    },
    {
      name: 'LinkedIn',
      icon: '/images/linkedin.png',
      onClick: handleLinkedInShare
    }
  ]

  return (
    <AnimatePresence>
      {isVisible ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 30 }}
          className='bottom-10 left-0 right-0 z-50 mb-10 flex justify-center md:fixed md:mb-0 md:pointer-events-none'
        >
          <div className='mx-4 flex items-center gap-4 rounded-2xl border border-line bg-card/95 px-6 py-3 shadow-card backdrop-blur-xl md:pointer-events-auto md:mx-0 md:gap-6 md:rounded-full md:px-8'>
            <div className='mr-2 flex items-center gap-2 border-r border-line pr-4'>
              <div className='rounded-lg bg-brand/10 p-1.5 text-brand'>
                <Share2 className='h-4 w-4' aria-hidden />
              </div>
              <span className='text-xs font-extrabold uppercase tracking-[0.15em] text-ink'>
                Share
              </span>
            </div>

            <div className='flex items-center gap-5'>
              {shareItems.map((item) => (
                <motion.button
                  key={item.name}
                  onClick={item.onClick}
                  whileHover={{ y: -4, scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className='relative flex items-center justify-center'
                  aria-label={`Share on ${item.name}`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.icon}
                    alt={item.name}
                    className='h-5 w-5 object-contain'
                  />
                  <div className='absolute -top-10 scale-0 whitespace-nowrap rounded-md bg-ink px-2 py-1 text-[10px] font-bold text-paper transition-all group-hover:scale-100'>
                    {item.name}
                  </div>
                </motion.button>
              ))}

              <motion.button
                onClick={handleCopyLink}
                whileHover={{ y: -4, scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className='group relative flex items-center justify-center p-0.5'
                aria-label='Copy link'
              >
                <AnimatePresence mode='wait'>
                  {copied ? (
                    <motion.div
                      key='check'
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                      className='text-brand'
                    >
                      <Check className='h-5 w-5' strokeWidth={3} aria-hidden />
                    </motion.div>
                  ) : (
                    <motion.div
                      key='copy'
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                      className='text-muted-foreground transition-colors group-hover:text-brand'
                    >
                      <Copy className='h-5 w-5' aria-hidden />
                    </motion.div>
                  )}
                </AnimatePresence>
                <div className='absolute -top-10 scale-0 whitespace-nowrap rounded-md bg-ink px-2 py-1 text-[10px] font-bold text-paper transition-all group-hover:scale-100'>
                  {copied ? 'Copied!' : 'Copy Link'}
                </div>
              </motion.button>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}

export default ShareSection
