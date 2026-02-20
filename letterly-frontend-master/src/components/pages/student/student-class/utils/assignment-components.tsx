import React from 'react'
import { AssignmentDto } from '@/services/LetterlyApi'
import { StudentEssay } from '@/components/common/student-assignments-dialogs/student-essay/student-essay'
import { StudentWorksheet } from '@/components/common/student-assignments-dialogs/student-worksheet/student-worksheet'
import { StudentLesson } from '@/components/common/student-assignments-dialogs/student-lesson/student-lesson'
import { StudentVideo } from '@/components/common/student-assignments-dialogs/student-video/student-video'

export type AssignmentComponentProps = {
  data: AssignmentDto
  triggerButton?: React.ReactNode
  canOpen?: boolean
}

/**
 * Map assignment types to their corresponding dialog components
 */
export const AssignmentTypeComponents: Record<string, React.FC<AssignmentComponentProps>> = {
  ESSAY: StudentEssay,
  WORKSHEET: StudentWorksheet,
  LESSON: StudentLesson,
  RECORDING: StudentVideo // RECORDING assignment type (previously called VIDEO)
}

/**
 * Get the appropriate assignment component for a given assignment type
 * @param type - The assignment type (case-insensitive)
 * @returns The component for the assignment type, or an empty component if not found
 */
export const getAssignmentComponent = (type: string) => {
  const normalizedType = type.toUpperCase()
  return AssignmentTypeComponents[normalizedType] || (() => <></>)
}
