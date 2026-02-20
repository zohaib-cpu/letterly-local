'use client'

import React from 'react'
import { BaseAssignmentPage } from './partials/base-assignment-page'
import { StudentVideo } from '@/components/common/student-assignments-dialogs/student-video/student-video'

interface StudentRecordingAssignmentPageProps {
  assignmentId: string
}

export const StudentRecordingAssignmentPage: React.FC<StudentRecordingAssignmentPageProps> = ({
  assignmentId
}) => {
  return <BaseAssignmentPage assignmentId={assignmentId} ModalComponent={StudentVideo} />
}
