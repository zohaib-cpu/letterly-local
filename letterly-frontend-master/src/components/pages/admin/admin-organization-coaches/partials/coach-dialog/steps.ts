import { DialogStep } from 'components/common/form/dialog-form/dialog-form'
import React from 'react'
import { CoachFormDialog } from './coach-form-dialog'
import { CoachDialogProps } from './types'
import { CoachDetails } from './coach-details'

export const COACH_STEPS = (props: CoachDialogProps): DialogStep[] => [
  {
    content: React.createElement(CoachFormDialog, props),
    dialogContentStyles: 'max-w-2xl'
  }
]

export const VIEW_COACH_STEPS = [
  {
    content: React.createElement(CoachDetails),
    dialogContentStyles: 'max-w-2xl'
  }
]
