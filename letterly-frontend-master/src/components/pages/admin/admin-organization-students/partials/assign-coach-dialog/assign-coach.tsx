import DialogFormProvider from 'components/common/form/dialog-form/dialog-form'
import React from 'react'
import { ASSIGN_COACH_STEPS } from './steps'
import { DropdownMenuItem } from '@/components/ui/dropdown-menu'
import { AdminStudentDto } from '@/services/LetterlyApi'

interface AssignCoachProps {
  data: AdminStudentDto
}

export const AssignCoach: React.FC<AssignCoachProps> = ({ data }) => {
  return (
    <DialogFormProvider
      steps={ASSIGN_COACH_STEPS()}
      header="Assign User coach"
      triggerButton={
        <DropdownMenuItem onSelect={(e) => e.preventDefault()}>Assign User Coach</DropdownMenuItem>
      }
      initialDialogData={data}
    />
  )
}
