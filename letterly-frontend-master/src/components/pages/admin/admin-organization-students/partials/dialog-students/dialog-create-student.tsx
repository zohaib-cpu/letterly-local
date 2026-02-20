import { Button } from '@/components/ui/button'
import DialogFormProvider from '@/components/common/form/dialog-form/dialog-form'
import React from 'react'
import { STUDENT_STEPS } from './steps'

export const DialogCreateStudent: React.FC = () => {
  return (
    <DialogFormProvider
      steps={STUDENT_STEPS({ isEdit: false })}
      header="Add new Student"
      triggerButton={<Button className="ml-auto">+ Student</Button>}
      initialDialogData={[]}
    />
  )
}
