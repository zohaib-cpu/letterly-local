import { Skeleton } from 'components/ui/skeleton'
import React, { PropsWithChildren } from 'react'

export const ViewLoadingTabs: React.FC<PropsWithChildren> = ({ children }) => {
  return (
    <>
      <div className="flex space-x-2 mb-6">
        <Skeleton className="h-10 w-32" />
        <Skeleton className="h-10 w-32" />
        <Skeleton className="h-10 w-32" />
      </div>
      {children}
    </>
  )
}
