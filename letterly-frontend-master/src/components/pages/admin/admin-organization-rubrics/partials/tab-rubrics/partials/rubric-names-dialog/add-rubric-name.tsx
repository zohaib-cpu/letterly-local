import { Button } from '@/components/ui/button'
import DialogFormProvider from '@/components/common/form/dialog-form/dialog-form'
import { RUBRIC_NAME_STEPS } from './steps'
import React from 'react'

export const AddRubricName: React.FC = () => {
  return (
    <DialogFormProvider
      steps={RUBRIC_NAME_STEPS({ isEdit: false })}
      header="Add Rubric Name"
      triggerButton={<Button className="ml-auto">+ Rubric Name</Button>}
      initialDialogData={[]}
    />
  )
}
