import React from 'react'
import { StudentRecordingAssignmentPage } from '../../../../../../components/pages/student/student-assignments/student-recording-assignment-page'

export default function RecordingAssignmentPage({
  params
}: {
  params: { organization: string; assignmentId: string }
}) {
  return <StudentRecordingAssignmentPage assignmentId={params.assignmentId} />
}
