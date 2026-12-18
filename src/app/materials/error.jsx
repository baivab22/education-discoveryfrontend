'use client'

import Link from 'next/link'

export default function MaterialsError({ reset }) {
  return (
    <main className='mx-auto max-w-xl px-5 py-24 text-center'>
      <h1 className='text-2xl font-extrabold text-gray-900'>
        Materials are temporarily unavailable
      </h1>
      <p className='mt-3 text-sm text-gray-500'>
        Please try again in a moment. Your place in the browser will be kept.
      </p>
      <div className='mt-6 flex justify-center gap-3'>
        <button
          type='button'
          onClick={reset}
          className='rounded-lg bg-[#1E7167] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#175A52]'
        >
          Try again
        </button>
        <Link
          href='/materials'
          className='rounded-lg border border-gray-200 px-5 py-2.5 text-sm font-bold text-gray-600 hover:bg-gray-50'
        >
          All materials
        </Link>
      </div>
    </main>
  )
}
