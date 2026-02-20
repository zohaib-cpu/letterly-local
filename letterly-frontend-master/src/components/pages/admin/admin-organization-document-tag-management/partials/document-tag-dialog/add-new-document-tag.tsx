'use client'

import { Button } from '@/components/ui/button'
import DialogFormProvider from 'components/common/form/dialog-form/dialog-form'
import { DOCUMENT_TAG_STEPS } from './steps'
import React from 'react'

export const AddNewDocumentTag: React.FC = () => {
  return (
    <DialogFormProvider
      steps={DOCUMENT_TAG_STEPS({ isEdit: false })}
      header="Add new Tag"
      triggerButton={<Button className="ml-auto">+ Document Tag</Button>}
      initialDialogData={[]}
    />
  )
}
