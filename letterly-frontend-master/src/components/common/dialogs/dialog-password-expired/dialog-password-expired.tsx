'use client'

import DialogFormProvider from 'components/common/form/dialog-form/dialog-form'
import React from 'react'
import { CHANGE_PASSWORD_STEPS } from '@/components/common/dialogs/dialog-password-expired/steps'
import { useUserProfile } from '@/services/query/useUserProfile'

export const DialogPasswordExpired: React.FC = () => {
  const { data, isPending, isError } = useUserProfile([])

  if (isPending) {
    return
  }

  if (isError) {
    return
  }

  if (data.isPasswordExpired) {
    return (
      <DialogFormProvider
        steps={CHANGE_PASSWORD_STEPS}
        openWithoutClosing={true}
        header="Password expired"
        initialDialogData={{
          userType: data.rawData.userType
        }}
      />
    )
  }

  return
}
