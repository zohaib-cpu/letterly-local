import DialogFormProvider from '@/components/common/form/dialog-form/dialog-form'
import React from 'react'
import { DropdownMenuItem } from '@/components/ui/dropdown-menu'
import { RubricNameDto } from '@/services/LetterlyApi'
import { RUBRIC_NAME_STEPS } from './steps'

export const DialogEditRubricName: React.FC<RubricNameDto> = (data) => {
  const { rubricName } = data

  return (
    <DialogFormProvider
      steps={RUBRIC_NAME_STEPS({ isEdit: true })}
      header={`Edit '${rubricName}' rubric`}
      triggerButton={
        <DropdownMenuItem onSelect={(e) => e.preventDefault()}>Edit rubric</DropdownMenuItem>
      }
      initialDialogData={data}
    />
  )
}
