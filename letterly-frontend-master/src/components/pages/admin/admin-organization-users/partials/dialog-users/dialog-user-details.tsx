import DialogFormProvider from '@/components/common/form/dialog-form/dialog-form'
import React from 'react'
import { USER_DETAILS_STEPS } from './steps'
import { DropdownMenuItem } from '@/components/ui/dropdown-menu'
import { AdminUserDto } from '@/services/LetterlyApi'

export const DialogUserDetails: React.FC<{ data: AdminUserDto }> = ({ data }) => {
  return (
    <DialogFormProvider
      steps={USER_DETAILS_STEPS}
      header={data.fullUserName}
      triggerButton={
        <DropdownMenuItem onSelect={(e) => e.preventDefault()}>User details</DropdownMenuItem>
      }
      initialDialogData={data}
    />
  )
}
