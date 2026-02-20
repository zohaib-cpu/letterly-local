import DialogFormProvider from 'components/common/form/dialog-form/dialog-form'
import React from 'react'
import { PUBLICATION_STEPS } from './steps'
import { DropdownMenuItem } from '@/components/ui/dropdown-menu'

export const Publication: React.FC<{ data: any }> = ({ data }) => {
  return (
    <DialogFormProvider
      steps={PUBLICATION_STEPS()}
      header={data?.assignment?.assignmentName}
      triggerButton={
        <DropdownMenuItem onSelect={(e) => e.preventDefault()}>Show publication</DropdownMenuItem>
      }
      initialDialogData={data}
    />
  )
}
