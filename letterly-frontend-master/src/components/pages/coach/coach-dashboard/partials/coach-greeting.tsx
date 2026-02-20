import React from 'react'
import { useUserProfile } from '@/services/query/useUserProfile'
import { ViewError } from '@/components/common/view-error/view-error'
import { ViewLoadingGreetingText } from '@/components/common/view-loading/view-loading-greeting-text'

export const CoachGreeting: React.FC = () => {
  const { data, isPending, isError, error } = useUserProfile([])

  if (isPending) {
    return <ViewLoadingGreetingText />
  }

  if (isError) {
    return <ViewError error={error} />
  }

  return (
    <>
      <h1 className="text-4xl font-normal space-x-2 mt-[-40px]">
        Hello, <b>{data.rawData.firstName}</b>
        <span role="img" aria-label="wave">
          👋
        </span>
      </h1>
      <p className="text-sm text-gray-500 font-normal mb-6">
        Welcome to your portal! Below, you can view all relevant information and updates about your
        course progress.
      </p>
    </>
  )
}
