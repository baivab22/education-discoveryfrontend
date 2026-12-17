import { cn } from '@/lib/utils'

function Skeleton({ className, ...props }) {
  return (
    <div
      className={cn(
        'animate-featured-shimmer rounded-md bg-gradient-to-r from-muted via-sand to-muted bg-[length:200%_100%]',
        className
      )}
      {...props}
    />
  )
}

export { Skeleton }
