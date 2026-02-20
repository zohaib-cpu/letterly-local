import DialogFormProvider from '@/components/common/form/dialog-form/dialog-form'
import React from 'react'
import { DropdownMenuItem } from '@/components/ui/dropdown-menu'
import { RubricTypeDto } from '@/services/LetterlyApi'
import { RUBRIC_TYPE_STEPS } from './steps'

export const DialogEditRubricType: React.FC<RubricTypeDto> = (data) => {
  const { rubricType } = data

  return (
    <DialogFormProvider
      steps={RUBRIC_TYPE_STEPS({ isEdit: true })}
      header={`Edit '${rubricType}' rubric`}
      triggerButton={
        <DropdownMenuItem onSelect={(e) => e.preventDefault()}>Edit rubric</DropdownMenuItem>
      }
      initialDialogData={data}
    />
  )
}
