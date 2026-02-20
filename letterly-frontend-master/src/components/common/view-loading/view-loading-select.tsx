import React from 'react'
import { cn } from '@/utils/cn'
import { Skeleton } from '@/components/ui/skeleton'

interface ViewLoadingSelectProps {
  className?: string
  label?: boolean
}

export const ViewLoadingSelect: React.FC<ViewLoadingSelectProps> = ({ className, label }) => {
  return (
    <div className={cn(label ? 'h-[70px]' : 'h-[52px]', className)}>
      {label ? (
        <div className="h-full grid grid-rows-[16px_1fr] gap-2">
          <Skeleton className="w-24" />
          <Skeleton className="w-full text-gray-500" />
        </div>
      ) : (
        <Skeleton className="w-full h-full text-gray-500" />
      )}
    </div>
  )
}
