import { DialogStep } from 'components/common/form/dialog-form/dialog-form'
import React from 'react'
import ViewAssignmentContent from './view-assignment-content'

export const VIEW_ASSIGNEMNT_STEPS: DialogStep[] = [
  {
    content: React.createElement(ViewAssignmentContent),
    dialogContentStyles: 'max-w-4xl'
  }
]
