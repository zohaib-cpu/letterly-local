import React from 'react'
import { StudentLessonAssignmentPage } from '../../../../../../components/pages/student/student-assignments/student-lesson-assignment-page'

export default function LessonAssignmentPage({
  params
}: {
  params: { organization: string; assignmentId: string }
}) {
  return <StudentLessonAssignmentPage assignmentId={params.assignmentId} />
}
