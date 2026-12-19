import { FolderOpen } from 'lucide-react'
import BrowseCard from './BrowseCard'

export default function BrowseGrid({
  items = [],
  type = 'level',
  basePath = '/materials',
  emptyMessage = 'Nothing has been added here yet.'
}) {
  if (!items.length) {
    return (
      <div className='rounded-2xl border border-dashed border-gray-200 bg-white px-6 py-14 text-center'>
        <div className='mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gray-50 text-gray-300'>
          <FolderOpen size={26} aria-hidden />
        </div>
        <p className='text-sm font-semibold text-gray-700'>{emptyMessage}</p>
        <p className='mt-1 text-xs text-gray-400'>
          Please check back after the next update.
        </p>
      </div>
    )
  }

  return (
    <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3'>
      {items.map((item, index) => (
        <BrowseCard
          key={`${type}-${item.slug || item.id || index}`}
          item={item}
          type={type}
          href={`${basePath}/${encodeURIComponent(item.slug)}`}
        />
      ))}
    </div>
  )
}
