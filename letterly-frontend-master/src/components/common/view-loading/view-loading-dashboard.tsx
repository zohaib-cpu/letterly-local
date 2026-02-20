import { Skeleton } from 'components/ui/skeleton'
import React from 'react'

export const ViewLoadingDashboard: React.FC = () => {
  return (
    <>
      <Skeleton className="h-40 mb-6" />
      <Skeleton className="h-10 max-w-lg mb-6" />
      <Skeleton className="h-40 max-w-4xl" />
    </>
  )
}
