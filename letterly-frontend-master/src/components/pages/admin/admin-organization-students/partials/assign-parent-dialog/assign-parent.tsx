import DialogFormProvider from 'components/common/form/dialog-form/dialog-form'
import React from 'react'
import { ASSIGN_PARENT_STEPS } from './steps'
import { DropdownMenuItem } from '@/components/ui/dropdown-menu'
import { AdminStudentDto } from '@/services/LetterlyApi'

export const AssignParent: React.FC<{ data: AdminStudentDto }> = ({ data }) => {
  return (
    <DialogFormProvider
      steps={ASSIGN_PARENT_STEPS()}
      header={`Assign parent to '${data.fullUserName}'`}
      triggerButton={
        <DropdownMenuItem onSelect={(e) => e.preventDefault()}>Assign Parent</DropdownMenuItem>
      }
      initialDialogData={data}
    />
  )
}
