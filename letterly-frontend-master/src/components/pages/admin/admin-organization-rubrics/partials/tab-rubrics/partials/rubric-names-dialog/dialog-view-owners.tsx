import DialogFormProvider from '@/components/common/form/dialog-form/dialog-form'
import React from 'react'
import { DropdownMenuItem } from '@/components/ui/dropdown-menu'
import { RubricNameDto } from '@/services/LetterlyApi'
import { VIEW_OWNERS_STEP } from './steps'

export const DialogViewOwners: React.FC<RubricNameDto> = (data) => {
  return (
    <DialogFormProvider
      steps={VIEW_OWNERS_STEP}
      header={data.rubricName}
      triggerButton={
        <DropdownMenuItem onSelect={(e) => e.preventDefault()}>View owners</DropdownMenuItem>
      }
      initialDialogData={data}
    />
  )
}
