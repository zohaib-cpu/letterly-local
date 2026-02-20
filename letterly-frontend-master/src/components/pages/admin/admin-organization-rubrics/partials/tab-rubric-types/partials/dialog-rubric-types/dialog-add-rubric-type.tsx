import { Button } from '@/components/ui/button'
import DialogFormProvider from '@/components/common/form/dialog-form/dialog-form'
import { RUBRIC_TYPE_STEPS } from './steps'
import React from 'react'

export const AddRubricType: React.FC = () => {
  return (
    <DialogFormProvider
      steps={RUBRIC_TYPE_STEPS({ isEdit: false })}
      header="Add Rubric Type"
      triggerButton={<Button>+ Rubric Type</Button>}
      initialDialogData={[]}
    />
  )
}
