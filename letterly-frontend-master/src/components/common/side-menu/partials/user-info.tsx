'use client'

import { Skeleton } from '@/components/ui/skeleton'
import { useUserProfile } from '@/services/query/useUserProfile'
import { ViewError } from '../../view-error/view-error'

export const UserInfo = () => {
  const { data, isError, error, isPending } = useUserProfile([])

  if (isPending) {
    return <Skeleton className="h-5 w-40" />
  }

  if (isError) {
    return <ViewError error={error} />
  }

  return <p className="text-sm text-gray-600 text-center">{data.rawData.fullUserName}</p>
}
