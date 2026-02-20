import DialogFormProvider from 'components/common/form/dialog-form/dialog-form'
import React from 'react'
import { COACH_STEPS } from './steps'
import { DropdownMenuItem } from '@/components/ui/dropdown-menu'
import { AdminCoachDto } from '@/services/LetterlyApi'

interface EditCoachProps {
  data: AdminCoachDto
}

export const EditCoach: React.FC<EditCoachProps> = ({ data }) => {
  return (
    <DialogFormProvider
      steps={COACH_STEPS({ isEdit: true })}
      header={`Edit Coach '${data.fullUserName}'`}
      triggerButton={
        <DropdownMenuItem onSelect={(e) => e.preventDefault()}>Edit Coach</DropdownMenuItem>
      }
      initialDialogData={data}
    />
  )
}
