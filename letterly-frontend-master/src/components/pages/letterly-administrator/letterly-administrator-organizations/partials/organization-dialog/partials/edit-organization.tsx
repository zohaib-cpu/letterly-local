import DialogFormProvider from 'components/common/form/dialog-form/dialog-form'
import React from 'react'
import { ORGANIZATION_STEPS } from '../steps'
import { OrganizationDto } from '@/services/LetterlyApi'
import { DropdownMenuItem } from '@/components/ui/dropdown-menu'

export const EditOrganization: React.FC<OrganizationDto> = (data) => {
  return (
    <DialogFormProvider
      steps={ORGANIZATION_STEPS({ isEdit: true })}
      header="Edit Organization"
      triggerButton={
        <DropdownMenuItem onSelect={(e) => e.preventDefault()} className="cursor-pointer">
          Edit
        </DropdownMenuItem>
      }
      initialDialogData={{ ...data }}
    />
  )
}
