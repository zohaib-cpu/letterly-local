import DialogFormProvider from '@/components/common/form/dialog-form/dialog-form'
import React from 'react'
import { CHANGE_ACCESS_CODE_STEPS } from './steps'
import { DropdownMenuItem } from '@/components/ui/dropdown-menu'
import { AdminUserDto } from '@/services/LetterlyApi'

export const DialogChangeAccessCode: React.FC<{ data: AdminUserDto }> = ({ data }) => {
  return (
    <DialogFormProvider
      steps={CHANGE_ACCESS_CODE_STEPS}
      header={`Change access code for '${data.fullUserName}'`}
      triggerButton={
        <DropdownMenuItem onSelect={(e) => e.preventDefault()}>Set access code</DropdownMenuItem>
      }
      initialDialogData={data}
    />
  )
}
