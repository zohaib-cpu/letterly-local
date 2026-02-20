import { DialogStep } from '@/components/common/form/dialog-form/dialog-form'
import React from 'react'
import { StepChangePassword } from '@/components/common/dialogs/dialog-password-expired/partials/step-change-password'

export const CHANGE_PASSWORD_STEPS: DialogStep[] = [
  {
    content: React.createElement(StepChangePassword),
    dialogContentStyles: 'max-w-screen-2xl'
  }
]
