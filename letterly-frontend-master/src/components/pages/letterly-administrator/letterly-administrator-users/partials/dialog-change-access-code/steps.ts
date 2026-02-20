import { DialogStep } from 'components/common/form/dialog-form/dialog-form'
import React from 'react'
import { AccessCodeForm } from './partials/access-code-form'

export const CHANGE_ACCESS_CODE_STEPS: DialogStep[] = [
  {
    content: React.createElement(AccessCodeForm),
    dialogContentStyles: 'max-w-md'
  }
]
