import DialogFormProvider from 'components/common/form/dialog-form/dialog-form'
import React from 'react'
import { ORGANIZATION_STEPS } from '../steps'
import { Button } from '@/components/ui/button'

export const AddOrganization: React.FC = () => {
  return (
    <DialogFormProvider
      steps={ORGANIZATION_STEPS({ isEdit: false })}
      header="Add new Organization"
      triggerButton={<Button>+ Add Organization</Button>}
      initialDialogData={[]}
    />
  )
}
