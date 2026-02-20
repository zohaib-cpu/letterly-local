import { Button } from '@/components/ui/button'
import DialogFormProvider from '@/components/common/form/dialog-form/dialog-form'
import React from 'react'
import { USER_STEPS } from './steps'

export const DialogCreateUser: React.FC = () => {
  return (
    <DialogFormProvider
      steps={USER_STEPS({ isEdit: false })}
      header="Add new User"
      triggerButton={<Button className="ml-auto">+ User</Button>}
      initialDialogData={[]}
    />
  )
}
