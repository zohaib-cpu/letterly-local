'use client'

import React from 'react'
import { FormCode } from './form-code'
import { FormCredentials } from './form-credentials'
import OrSeparator from './or-separator'
import { FormSso } from './form-sso'
import { LostPasswordButton } from '../../root-lost-password/partials/lost-password-button'
import { useConfirmUserRelationWithToast } from '../hooks/useConfirmUserRelationWithToast'

export const FormLogin = () => {
  useConfirmUserRelationWithToast()

  return (
    <div className="mt-5">
      <FormCredentials />
      <OrSeparator />
      <FormSso />
      <OrSeparator />
      <FormCode />
      <OrSeparator />
      <LostPasswordButton />
    </div>
  )
}
