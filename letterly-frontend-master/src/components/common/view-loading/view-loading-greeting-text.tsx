import { Skeleton } from 'components/ui/skeleton'
import React from 'react'

export const ViewLoadingGreetingText: React.FC = () => {
  return (
    <>
      <Skeleton className="h-10 w-80 mb-2" />
      <Skeleton className="h-4 w-96" />
    </>
  )
}
