import DialogFormProvider from 'components/common/form/dialog-form/dialog-form'
import React from 'react'
import { ProgramDto } from '@/services/LetterlyApi'
import { DropdownMenuItem } from '@/components/ui/dropdown-menu'
import { VIEW_PROGRAM_STEPS } from './steps'

export const ViewProgram: React.FC<ProgramDto> = (data) => {
  return (
    <DialogFormProvider
      steps={VIEW_PROGRAM_STEPS()}
      header={`${data.programName} program`}
      triggerButton={
        <DropdownMenuItem onSelect={(e) => e.preventDefault()} className="cursor-pointer">
          View program
        </DropdownMenuItem>
      }
      initialDialogData={{ ...data }}
    />
  )
}
