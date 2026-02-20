import { DialogStep } from 'components/common/form/dialog-form/dialog-form'
import React from 'react'
import { EditCoachDialog } from './edit-coach-dialog'

export const EDIT_COACH_STEPS = (): DialogStep[] => [
  {
    content: React.createElement(EditCoachDialog),
    dialogContentStyles: 'max-w-md'
  }
]
