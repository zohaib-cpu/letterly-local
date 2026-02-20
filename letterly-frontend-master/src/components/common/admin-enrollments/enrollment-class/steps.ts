import { DialogStep } from 'components/common/form/dialog-form/dialog-form'
import React from 'react'
import { AddEnrollmentClassDialog } from './add-enrollment-class-dialog'

export const ADD_ENROLLMENT_CLASS_STEPS = (): DialogStep[] => [
  {
    content: React.createElement(AddEnrollmentClassDialog),
    dialogContentStyles: 'max-w-md'
  }
]
