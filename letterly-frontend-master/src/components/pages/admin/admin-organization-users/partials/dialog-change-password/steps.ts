import { DialogStep } from 'components/common/form/dialog-form/dialog-form'
import React from 'react'
import { FormChangePassword } from './partials/form-change-password'

export const CHANGE_PASSWORD_STEPS: DialogStep[] = [
  {
    content: React.createElement(FormChangePassword),
    dialogContentStyles: 'max-w-md'
  }
]
