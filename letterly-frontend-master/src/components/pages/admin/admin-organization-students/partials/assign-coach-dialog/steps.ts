import { DialogStep } from 'components/common/form/dialog-form/dialog-form'
import React from 'react'
import { FormAssignCoach } from './partials/form-assign-coach'

export const ASSIGN_COACH_STEPS = (): DialogStep[] => [
  {
    content: React.createElement(FormAssignCoach),
    dialogContentStyles: 'max-w-md'
  }
]
