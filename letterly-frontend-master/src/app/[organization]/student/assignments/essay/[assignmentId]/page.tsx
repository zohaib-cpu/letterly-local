import React from 'react'
import { StudentEssayAssignmentPage } from '../../../../../../components/pages/student/student-assignments/student-essay-assignment-page'

export default function EssayAssignmentPage({
  params
}: {
  params: { organization: string; assignmentId: string }
}) {
  return <StudentEssayAssignmentPage assignmentId={params.assignmentId} />
}
