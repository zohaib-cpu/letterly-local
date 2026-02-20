import DialogFormProvider from 'components/common/form/dialog-form/dialog-form'
import React from 'react'
import { EDIT_COACH_STEPS } from './steps'
import { DropdownMenuItem } from '@/components/ui/dropdown-menu'

export const EditCoach: React.FC<any> = ({ data }) => {
  return (
    <DialogFormProvider
      steps={EDIT_COACH_STEPS()}
      header="Edit coach"
      triggerButton={
        <DropdownMenuItem onSelect={(e) => e.preventDefault()}>Edit Coach</DropdownMenuItem>
      }
      initialDialogData={data}
    />
  )
}
