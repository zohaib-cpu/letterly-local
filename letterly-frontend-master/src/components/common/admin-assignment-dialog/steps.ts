import { DialogStep } from '../form/dialog-form/dialog-form'
import React from 'react'
import { AssignmentDialog } from './assignment-dialog'
import { AssignmentDialogProps } from './types'

export const ASSIGNMENT_STEPS = (props: AssignmentDialogProps): DialogStep[] => [
  {
    content: React.createElement(AssignmentDialog, props),
    dialogContentStyles: '!max-w-[1000px]' // Wider modal for full toolbar display
  }
]
