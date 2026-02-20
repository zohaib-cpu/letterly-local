import { DialogStep } from 'components/common/form/dialog-form/dialog-form'
import React from 'react'
import { ClassDialog } from './partials/class-dialog'
import { ClassDialogProps } from './types'

export const CLASS_STEPS = (props: ClassDialogProps): DialogStep[] => [
  {
    content: React.createElement(ClassDialog, props),
    dialogContentStyles: 'max-w-5xl'
  }
]
