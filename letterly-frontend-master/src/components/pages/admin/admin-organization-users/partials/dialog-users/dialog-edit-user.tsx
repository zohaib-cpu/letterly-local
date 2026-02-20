import DialogFormProvider from '@/components/common/form/dialog-form/dialog-form'
import React from 'react'
import { USER_STEPS } from './steps'
import { DropdownMenuItem } from '@/components/ui/dropdown-menu'
import { AdminUserDto } from '@/services/LetterlyApi'

export const DialogEditUser: React.FC<{ data: AdminUserDto }> = ({ data }) => {
  return (
    <DialogFormProvider
      steps={USER_STEPS({ isEdit: true })}
      header={`Edit User '${data.fullUserName}'`}
      triggerButton={
        <DropdownMenuItem onSelect={(e) => e.preventDefault()}>Edit user</DropdownMenuItem>
      }
      initialDialogData={data}
    />
  )
}
