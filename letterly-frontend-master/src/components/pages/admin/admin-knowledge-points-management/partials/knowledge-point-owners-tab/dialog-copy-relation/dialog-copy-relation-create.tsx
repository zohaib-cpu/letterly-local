'use client'

import DialogFormProvider from 'components/common/form/dialog-form/dialog-form'
import { COPY_RELATION_STEPS } from './steps'
import React from 'react'
import { DropdownMenuItem } from '@/components/ui/dropdown-menu'

export const DialogCopyRelationCreate: React.FC = () => {
  return (
    <DialogFormProvider
      steps={COPY_RELATION_STEPS()}
      header="Copy Relation"
      triggerButton={
        <DropdownMenuItem className="cursor-pointer" onSelect={(e) => e.preventDefault()}>
          Copy From...
        </DropdownMenuItem>
      }
      initialDialogData={[]}
    />
  )
}
