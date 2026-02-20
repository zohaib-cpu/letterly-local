import React from 'react'
import { Skeleton } from 'components/ui/skeleton'

interface ViewLoadingDropdownProps {
  itemCount?: number
}

export const ViewLoadingDropdown = ({ itemCount = 3 }: ViewLoadingDropdownProps) => {
  return (
    <>
      {Array.from({ length: itemCount }, (_, index) => (
        <div key={`skeleton-${index}`} className="space-y-2 py-1">
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-3 w-1/2" />
        </div>
      ))}
    </>
  )
}
