import { Button } from '@/components/ui/button'
import DialogFormProvider from 'components/common/form/dialog-form/dialog-form'
import { NEW_STUDENT_STEPS } from './steps'
import React from 'react'
import { URL_PARAMS } from '@/data/url-params'

export const AddNewStudent: React.FC = () => {
  const params = [
    {
      name: URL_PARAMS.DIALOG,
      value: `true`
    }
  ]

  return (
    <DialogFormProvider
      steps={NEW_STUDENT_STEPS()}
      header="Add new Student"
      triggerButton={<Button className="ml-auto">+ Student</Button>}
      initialDialogData={[]}
      params={params}
    />
  )
}
