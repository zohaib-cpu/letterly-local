import { DialogStep } from 'components/common/form/dialog-form/dialog-form'
import React from 'react'
import { UserForm } from './partials/user-form'
import { UserDialogProps } from './types'
import { UserDetails } from './partials/user-details'

export const USER_STEPS = (props: UserDialogProps): DialogStep[] => [
  {
    content: React.createElement(UserForm, props),
    dialogContentStyles: 'max-w-2xl'
  }
]

export const USER_DETAILS_STEPS = [
  {
    content: React.createElement(UserDetails),
    dialogContentStyles: 'max-w-2xl'
  }
]
