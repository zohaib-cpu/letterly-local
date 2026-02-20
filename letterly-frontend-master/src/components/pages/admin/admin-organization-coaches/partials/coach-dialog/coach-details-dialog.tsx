import DialogFormProvider from 'components/common/form/dialog-form/dialog-form'
import React from 'react'
import { VIEW_COACH_STEPS } from './steps'
import { DropdownMenuItem } from '@/components/ui/dropdown-menu'
import { AdminCoachDto } from '@/services/LetterlyApi'

interface CoachDetailsDialog {
  data: AdminCoachDto
}

export const CoachDetailsDialog: React.FC<CoachDetailsDialog> = ({ data }) => {
  return (
    <DialogFormProvider
      steps={VIEW_COACH_STEPS}
      header={data.fullUserName}
      triggerButton={
        <DropdownMenuItem onSelect={(e) => e.preventDefault()}>Coach Details</DropdownMenuItem>
      }
      initialDialogData={data}
    />
  )
}
