import { useScope } from '@/hooks/useScope'
import { StudentReportGrades } from './student-report-grades'
import React from 'react'
import { CoachReportGrades } from './coach-report-grades'

export const ReportGrades = () => {
  const { isStudentScope, isParentScope, isCoachScope, isAdminScope } = useScope()

  return (
    <React.Fragment>
      {(isStudentScope || isParentScope || isAdminScope) && <StudentReportGrades />}
      {isCoachScope && <CoachReportGrades />}
    </React.Fragment>
  )
}
