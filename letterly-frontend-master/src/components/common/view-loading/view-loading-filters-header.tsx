import { Skeleton } from '@/components/ui/skeleton'
import React from 'react'
import { cn } from '@/utils/cn'

interface ViewLoadingFiltersHeaderProps {
  isHeader?: boolean
}

export const ViewLoadingFiltersHeader: React.FC<ViewLoadingFiltersHeaderProps> = (props) => {
  const { isHeader = true } = props

  return (
    <div className="flex justify-between items-center mb-4">
      {isHeader && <Skeleton className="h-10 w-32" />}
      <div
        className={cn('flex items-center justify-end space-x-2', {
          'w-full': !isHeader
        })}
      >
        <Skeleton className="h-10 w-32" />
        <Skeleton className="h-10 w-32" />
      </div>
    </div>
  )
}
