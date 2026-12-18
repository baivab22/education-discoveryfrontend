export default function MaterialsLoading() {
  return (
    <main className='mx-auto max-w-5xl px-5 pb-24 pt-10 sm:px-8'>
      <div className='h-4 w-64 animate-pulse rounded bg-gray-100' />
      <div className='mt-10 h-10 w-2/3 animate-pulse rounded-lg bg-gray-100' />
      <div className='mt-3 h-4 w-1/2 animate-pulse rounded bg-gray-100' />
      <div className='mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3'>
        {[1, 2, 3, 4, 5, 6].map((item) => (
          <div
            key={item}
            className='h-40 animate-pulse rounded-2xl border border-gray-100 bg-white'
          />
        ))}
      </div>
    </main>
  )
}
