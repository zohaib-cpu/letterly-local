import React from 'react'
import { useOrganization } from '@/hooks/useOrganization'
import { useStudentClasses } from '@/services/query/useStudentClasses'
import { useParentChildDetails } from '@/hooks/useParentChildDetails'
import { BannerInsightsBase } from './banner-insights-base'

export const StudentBannerInsights = () => {
  const { organization } = useOrganization()
  const { parentHeaders } = useParentChildDetails()
  const {
    data: studentClassesData,
    isPending,
    isError,
    error
  } = useStudentClasses([organization, {}, { headers: parentHeaders }])

  return (
    <BannerInsightsBase
      classesData={studentClassesData}
      isPending={isPending}
      isError={isError}
      error={error}
    />
  )
}
