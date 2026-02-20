import { Button } from '@/components/ui/button'
import DialogFormProvider from 'components/common/form/dialog-form/dialog-form'
import { CLASS_STEPS } from './steps'
import React from 'react'

export const DialogClassCreate: React.FC = () => {
  return (
    <DialogFormProvider
      steps={CLASS_STEPS({ isEdit: false })}
      header="Add New Class"
      triggerButton={<Button className="">+ Class</Button>}
      initialDialogData={[]}
    />
  )
}
