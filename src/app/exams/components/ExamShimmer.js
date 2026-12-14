const ExamShimmer = () => {
  return (
    <div className='flex h-full flex-col overflow-hidden border border-line bg-card animate-pulse'>
      <div className='h-24 border-b border-line bg-sand' />
      <div className='flex flex-1 flex-col p-5'>
        <div className='mb-4 h-5 w-3/4 bg-sand' />
        <div className='mb-4 h-3 w-1/2 bg-sand' />
        <div className='mt-auto grid grid-cols-2 gap-4 border-t border-line pt-4'>
          <div className='h-3 w-full bg-sand' />
          <div className='h-3 w-full bg-sand' />
        </div>
        <div className='mt-4 border-t border-line pt-4'>
          <div className='h-3 w-1/2 bg-sand' />
        </div>
      </div>
    </div>
  )
}

export default ExamShimmer
