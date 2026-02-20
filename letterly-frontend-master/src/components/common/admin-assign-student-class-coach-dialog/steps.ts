import { DialogStep } from 'components/common/form/dialog-form/dialog-form'
import React from 'react'
import { FormAssignStudentClassCoach } from './partials/form-assign-student-class-coach'

export const ADMIN_ASSIGN_STUDENT_CLASS_COACH_STEPS = (): DialogStep[] => [
  {
    content: React.createElement(FormAssignStudentClassCoach),
    dialogContentStyles: 'max-w-md'
  }
]
