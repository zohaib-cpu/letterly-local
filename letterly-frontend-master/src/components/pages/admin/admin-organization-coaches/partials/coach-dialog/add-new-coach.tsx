import { Button } from '@/components/ui/button'
import DialogFormProvider from 'components/common/form/dialog-form/dialog-form'
import React from 'react'
import { COACH_STEPS } from './steps'

export const AddNewCoach: React.FC = () => {
  return (
    <DialogFormProvider
      steps={COACH_STEPS({ isEdit: false })}
      header="Add new Coach"
      triggerButton={<Button>+ Coach</Button>}
      initialDialogData={[]}
    />
  )
}
