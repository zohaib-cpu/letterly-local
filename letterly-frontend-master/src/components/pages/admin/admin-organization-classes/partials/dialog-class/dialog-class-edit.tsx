import DialogFormProvider from 'components/common/form/dialog-form/dialog-form'
import React from 'react'
import { DropdownMenuItem } from '@/components/ui/dropdown-menu'
import { ClassDto } from '@/services/LetterlyApi'
import { CLASS_STEPS } from './steps'

interface EditClassProps {
  data: ClassDto
}

export const DialogClassEdit: React.FC<EditClassProps> = ({ data }) => {
  const { className } = data

  return (
    <DialogFormProvider
      steps={CLASS_STEPS({ isEdit: true })}
      header={`Edit '${className}' class`}
      triggerButton={
        <DropdownMenuItem onSelect={(e) => e.preventDefault()}>Edit Class</DropdownMenuItem>
      }
      initialDialogData={data}
    />
  )
}
