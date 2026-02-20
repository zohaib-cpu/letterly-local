import { DialogStep } from 'components/common/form/dialog-form/dialog-form'
import React from 'react'
import { FormAssignParent } from './partials/form-assign-parent'

export const ASSIGN_PARENT_STEPS = (): DialogStep[] => [
  {
    content: React.createElement(FormAssignParent),
    dialogContentStyles: 'max-w-md'
  }
]
