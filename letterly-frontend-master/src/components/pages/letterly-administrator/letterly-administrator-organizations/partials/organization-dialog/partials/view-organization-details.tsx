import DialogFormProvider from 'components/common/form/dialog-form/dialog-form'
import React from 'react'
import { ORGANIZATION_DETAILS_STEPS } from '../steps'
import { OrganizationDto } from '@/services/LetterlyApi'
import { DropdownMenuItem } from '@/components/ui/dropdown-menu'

export const ViewOrganizationDetails: React.FC<OrganizationDto> = (data) => {
  return (
    <DialogFormProvider
      steps={ORGANIZATION_DETAILS_STEPS}
      header="View Organization"
      triggerButton={
        <DropdownMenuItem onSelect={(e) => e.preventDefault()} className="cursor-pointer">
          View details
        </DropdownMenuItem>
      }
      initialDialogData={{ ...data }}
    />
  )
}
