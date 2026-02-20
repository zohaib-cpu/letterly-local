'use client'

import React from 'react'
import { BaseAssignmentPage } from './partials/base-assignment-page'
import { StudentWorksheet } from '@/components/common/student-assignments-dialogs/student-worksheet/student-worksheet'

interface StudentWorksheetAssignmentPageProps {
  assignmentId: string
}

export const StudentWorksheetAssignmentPage: React.FC<StudentWorksheetAssignmentPageProps> = ({
  assignmentId
}) => {
  return <BaseAssignmentPage assignmentId={assignmentId} ModalComponent={StudentWorksheet} />
}
