'use client'

import { Skeleton } from '@/components/ui/skeleton'

export const ViewLoadingVideo = () => {
  return (
    <div className="relative bg-black rounded-lg overflow-hidden aspect-video">
      <Skeleton className="absolute inset-0 w-full h-full bg-opacity-20 animate-pulse" />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <Skeleton className="h-12 w-12 rounded-full" />
          <Skeleton className="h-5 w-40" />
          <Skeleton className="h-4 w-24" />
        </div>
      </div>
      <div className="invisible" aria-hidden>
        {/* Keeps height via aspect-video while loading */}
      </div>
    </div>
  )
}

export default ViewLoadingVideo
