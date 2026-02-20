import { DialogStep } from 'components/common/form/dialog-form/dialog-form'
import React from 'react'
import { StudentForm } from './partials/student-form'
import { StudentDialogProps } from './types'

export const STUDENT_STEPS = (props: StudentDialogProps): DialogStep[] => [
  {
    content: React.createElement(StudentForm, props),
    dialogContentStyles: 'max-w-2xl'
  }
]
