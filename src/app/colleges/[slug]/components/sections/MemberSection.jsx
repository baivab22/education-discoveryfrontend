'use client'

import React, { useState, useEffect, useCallback } from 'react'
import { FaUser, FaPhoneAlt, FaBriefcase, FaTimes } from 'react-icons/fa'

const MemberSection = ({ validMembers }) => {
  const [selectedImage, setSelectedImage] = useState(null)

  const closeViewer = useCallback(() => {
    setSelectedImage(null)
  }, [])

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') closeViewer()
    }
    if (selectedImage) {
      document.addEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'hidden'
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [selectedImage, closeViewer])

  if (!validMembers || validMembers.length === 0) {
    return null
  }

  return (
    <>
      <section className='border border-line bg-card p-5 sm:p-7'>
        <p className='eyebrow'>People</p>
        <h2 className='mt-2 font-display text-xl font-semibold tracking-[-0.025em] text-ink sm:text-2xl'>
          College team
        </h2>

        <div className='mt-5 grid gap-3 sm:grid-cols-2'>
          {validMembers.map((member, index) => (
            <div
              key={index}
              className='group min-w-0 border border-line bg-paper p-4 transition-colors hover:border-brand/50 sm:p-5'
            >
              {/* Member Name */}
              {member.image_url ? (
                <div className='mb-4 flex items-center gap-4 border-b border-line pb-4'>
                  <button
                    type='button'
                    aria-label={`View ${member.name || 'team member'} photo`}
                    className='h-16 w-16 shrink-0 border border-line bg-card p-1 transition-colors hover:border-brand'
                    onClick={() =>
                      setSelectedImage({
                        src: member.image_url,
                        alt: member.name
                      })
                    }
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={member.image_url}
                      alt=''
                      className='h-full w-full object-cover'
                      width={64}
                      height={64}
                    />
                  </button>
                  {member.name?.trim() && (
                    <h3 className='text-base font-semibold leading-snug text-ink'>
                      {member.name}
                    </h3>
                  )}
                </div>
              ) : (
                <div className='mb-4 flex items-center gap-4 border-b border-line pb-4'>
                  <div className='grid h-16 w-16 shrink-0 place-items-center border border-line bg-card text-brand'>
                    <FaUser className='h-6 w-6' aria-hidden />
                  </div>
                  {member.name?.trim() && (
                    <h3 className='text-base font-semibold leading-snug text-ink'>
                      {member.name}
                    </h3>
                  )}
                </div>
              )}

              <div className='space-y-4'>
                {/* Role */}
                {member.role?.trim() && (
                  <div className='flex items-start gap-4'>
                    <div className='mt-0.5 grid h-8 w-8 shrink-0 place-items-center border border-line bg-card text-muted-foreground'>
                      <FaBriefcase className='h-3.5 w-3.5' aria-hidden />
                    </div>
                    <div>
                      <p className='text-[11px] font-semibold uppercase tracking-[0.1em] text-muted-foreground'>
                        Role
                      </p>
                      <p className='text-sm font-medium text-ink'>
                        {member.role}
                      </p>
                    </div>
                  </div>
                )}

                {/* Contact Number */}
                {member.contact_number?.trim() && (
                  <div className='flex items-start gap-4'>
                    <div className='mt-0.5 grid h-8 w-8 shrink-0 place-items-center border border-line bg-card text-brand'>
                      <FaPhoneAlt className='h-3.5 w-3.5' aria-hidden />
                    </div>
                    <div>
                      <p className='text-[11px] font-semibold uppercase tracking-[0.1em] text-muted-foreground'>
                        Contact
                      </p>
                      <a
                        href={`tel:${member.contact_number}`}
                        className='text-sm font-semibold text-brand underline-offset-4 hover:underline'
                      >
                        {member.contact_number}
                      </a>
                    </div>
                  </div>
                )}

                {/* Description */}
                {member.description?.trim() && (
                  <div className='mt-2 border-t border-line pt-4'>
                    <p className='text-sm leading-relaxed text-muted-foreground'>
                      "{member.description}"
                    </p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Full-Screen Image Viewer */}
      {selectedImage && (
        <div
          className='fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm animate-in fade-in duration-200'
          onClick={closeViewer}
        >
          <button
            onClick={closeViewer}
            className='absolute top-4 right-4 sm:top-6 sm:right-6 z-10 w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white transition-colors backdrop-blur-sm'
            aria-label='Close image viewer'
          >
            <FaTimes className='w-5 h-5' />
          </button>
          <img
            src={selectedImage.src}
            alt={selectedImage.alt}
            className='max-w-[90vw] max-h-[85vh] object-contain rounded-lg shadow-2xl animate-in zoom-in-95 duration-200'
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  )
}

export default MemberSection
