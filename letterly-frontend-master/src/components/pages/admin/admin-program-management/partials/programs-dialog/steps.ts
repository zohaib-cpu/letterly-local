import { DialogStep } from '@/components/common/form/dialog-form/dialog-form'
import React from 'react'
import { ProgramDialogProps } from './types'
import { ProgramDialog } from './partials/program-dialog'
import { ProgramDetails } from './partials/program-details'

export const PROGRAM_STEPS = (props: ProgramDialogProps): DialogStep[] => [
  {
    content: React.createElement(ProgramDialog, props),
    dialogContentStyles: 'max-w-4xl'
  }
]

export const VIEW_PROGRAM_STEPS = (): DialogStep[] => [
  {
    content: React.createElement(ProgramDetails),
    dialogContentStyles: 'max-w-4xl'
  }
]
