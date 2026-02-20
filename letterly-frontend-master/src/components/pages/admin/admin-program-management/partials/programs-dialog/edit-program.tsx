import DialogFormProvider from '@/components/common/form/dialog-form/dialog-form'
import React from 'react'
import { DropdownMenuItem } from '@/components/ui/dropdown-menu'
import { ProgramDto } from '@/services/LetterlyApi'
import { PROGRAM_STEPS } from './steps'

interface EditProgramProps {
  data: ProgramDto
}

export const EditProgram: React.FC<EditProgramProps> = ({ data }) => {
  const { programName } = data

  return (
    <DialogFormProvider
      steps={PROGRAM_STEPS({ isEdit: true })}
      header={`Edit '${programName}' program`}
      triggerButton={<DropdownMenuItem onSelect={(e) => e.preventDefault()}>Edit</DropdownMenuItem>}
      initialDialogData={data}
    />
  )
}
