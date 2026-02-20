import { useScope } from '@/hooks/useScope'
import React from 'react'
import { StudentReportBoxes } from './student-report-boxes'
import { CoachReportBoxes } from './coach-report-boxes'

export const ReportBoxes = () => {
  const { isCoachScope, isParentScope, isStudentScope, isAdminScope } = useScope()

  return (
    <React.Fragment>
      {(isStudentScope || isParentScope || isAdminScope) && <StudentReportBoxes />}
      {isCoachScope && <CoachReportBoxes />}
    </React.Fragment>
  )
}
