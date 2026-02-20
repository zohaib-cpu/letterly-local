import DialogFormProvider from '@/components/common/form/dialog-form/dialog-form'
import React from 'react'
import { CHANGE_PASSWORD_STEPS } from './steps'
import { DropdownMenuItem } from '@/components/ui/dropdown-menu'
import { AdminUserDto } from '@/services/LetterlyApi'

export const DialogChangePassword: React.FC<{ data: AdminUserDto }> = ({ data }) => {
  return (
    <DialogFormProvider
      steps={CHANGE_PASSWORD_STEPS}
      header={`Change password for '${data.fullUserName}'`}
      triggerButton={
        <DropdownMenuItem onSelect={(e) => e.preventDefault()}>Set password</DropdownMenuItem>
      }
      initialDialogData={data}
    />
  )
}
