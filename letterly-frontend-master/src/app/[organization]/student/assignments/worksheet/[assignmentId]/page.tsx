import React from 'react'
import { StudentWorksheetAssignmentPage } from '../../../../../../components/pages/student/student-assignments/student-worksheet-assignment-page'

export default function WorksheetAssignmentPage({
  params
}: {
  params: { organization: string; assignmentId: string }
}) {
  return <StudentWorksheetAssignmentPage assignmentId={params.assignmentId} />
}
