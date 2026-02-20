import { DialogStep } from 'components/common/form/dialog-form/dialog-form'
import React from 'react'
import { StudentDialog } from './student-dialog'

export const NEW_STUDENT_STEPS = (): DialogStep[] => [
  {
    content: React.createElement(StudentDialog),
    dialogContentStyles: 'max-w-md'
  }
]
