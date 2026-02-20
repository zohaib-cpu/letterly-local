import { useScope } from '@/hooks/useScope'
import React from 'react'
import { StudentBannerInsights } from './student-banner-insights'
import { CoachBannerInsights } from './coach-banner-insights'

export const BannerInsights = () => {
  const { isStudentScope, isParentScope, isCoachScope } = useScope()

  return (
    <React.Fragment>
      {(isStudentScope || isParentScope) && <StudentBannerInsights />}
      {isCoachScope && <CoachBannerInsights />}
    </React.Fragment>
  )
}
