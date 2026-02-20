'use client'

import DialogFormProvider from 'components/common/form/dialog-form/dialog-form'
import { KNOWLEDGE_POINT_OWNER_STEPS } from './steps'
import React from 'react'
import { DropdownMenuItem } from '@/components/ui/dropdown-menu'

export const DialogKnowledgePointOwnerCreate: React.FC = () => {
  return (
    <DialogFormProvider
      steps={KNOWLEDGE_POINT_OWNER_STEPS()}
      header="Assign New Owner"
      triggerButton={
        <DropdownMenuItem className="cursor-pointer" onSelect={(e) => e.preventDefault()}>
          Assign New
        </DropdownMenuItem>
      }
      initialDialogData={[]}
    />
  )
}
