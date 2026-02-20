import { DialogStep } from '../../../../../common/form/dialog-form/dialog-form'
import React from 'react'
import { StepUpdateAssignment } from './partials/step-update-assignment'

export const UPDATE_ASSIGNMENT_STEPS: DialogStep[] = [
  {
    content: React.createElement(StepUpdateAssignment),
    dialogContentStyles: 'max-w-md'
  }
]
