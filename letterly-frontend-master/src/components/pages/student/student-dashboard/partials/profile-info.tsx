import { ViewError } from '@/components/common/view-error/view-error'
import { ViewLoadingClasses } from '@/components/common/view-loading/view-loading-classes'
import { useUserProfile } from '@/services/query/useUserProfile'
import React from 'react'
import { useParentChildDetails } from '../../../../../hooks/useParentChildDetails'

export const ProfileInfo = () => {
  const { parentHeaders } = useParentChildDetails()

  const { data, isPending, isError, error } = useUserProfile([
    {
      headers: parentHeaders
    }
  ])

  if (isPending) {
    return (
      <ViewLoadingClasses
        itemsCount={1}
        size="medium"
        className="mt-4 grid grid-cols-1 md:grid-cols-1 gap-5"
      />
    )
  }

  if (isError) {
    return <ViewError error={error} />
  }

  return (
    <>
      <h1 className="text-4xl font-normal space-x-2 mt-[-30px]">
        Hello, <b>{data.rawData.firstName}</b>
        <span role="img" aria-label="wave">
          👋
        </span>
      </h1>
      <p className="text-sm text-gray-500 font-normal mb-3">
        Welcome to your portal! Below, you can view all relevant information and updates about your
        course progress.
      </p>
    </>
  )
}
