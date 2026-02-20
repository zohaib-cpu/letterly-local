import DialogFormProvider from 'components/common/form/dialog-form/dialog-form'
import React from 'react'
import { ADD_ENROLLMENT_CLASS_STEPS } from './steps'
import { DropdownMenuItem } from '@/components/ui/dropdown-menu'
import { AddEnrollmentClassType } from './types'

export const AddEnrollmentClass: React.FC<AddEnrollmentClassType> = ({ id }) => {
  return (
    <DialogFormProvider
      steps={ADD_ENROLLMENT_CLASS_STEPS()}
      header="Add to class"
      triggerButton={
        <DropdownMenuItem onSelect={(e) => e.preventDefault()}>Add to class</DropdownMenuItem>
      }
      initialDialogData={{ id }}
    />
  )
}
