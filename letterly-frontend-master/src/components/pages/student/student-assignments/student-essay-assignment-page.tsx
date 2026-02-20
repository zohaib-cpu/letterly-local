'use client'

import React from 'react'
import { BaseAssignmentPage } from './partials/base-assignment-page'
import { StudentEssay } from '@/components/common/student-assignments-dialogs/student-essay/student-essay'

interface StudentEssayAssignmentPageProps {
  assignmentId: string
}

export const StudentEssayAssignmentPage: React.FC<StudentEssayAssignmentPageProps> = ({
  assignmentId
}) => {
  return <BaseAssignmentPage assignmentId={assignmentId} ModalComponent={StudentEssay} />
}
