import { ViewError } from '@/components/common/view-error/view-error'
import { useUserProfile } from '@/services/query/useUserProfile'
import { Skeleton } from '@/components/ui/skeleton'
import React from 'react'

export const DashboardInformation = () => {
  const { data, isPending, isError, error } = useUserProfile([])

  if (isError) {
    return <ViewError error={error} />
  }

  if (isPending) {
    return (
      <div className="flex gap-14">
        <div className="flex-1">
          <div className="mt-8">
            <Skeleton className="h-10 w-80 mb-2" />
          </div>
          <Skeleton className="h-5 w-full max-w-md mb-6" />
        </div>
      </div>
    )
  }

  return (
    <section className="flex gap-14">
      <div className="flex-1">
        <h1 className="text-4xl font-normal space-x-2">
          Welcome back <b>{data.rawData.firstName}</b>
          <span role="img" aria-label="wave">
            👋
          </span>
        </h1>
        <p className="text-sm text-gray-500 font-normal mb-6">
          Below you can see main stats and elements you can admin in the system.
        </p>
      </div>
    </section>
  )
}
