'use client'

import { Button } from '@/components/ui/button'
import DialogFormProvider from 'components/common/form/dialog-form/dialog-form'
import { KNOWLEDGE_POINT_CLASSIFICATION_STEPS } from './steps'
import React from 'react'

export const DialogKnowledgePointClassificationCreate: React.FC = () => {
  return (
    <DialogFormProvider
      steps={KNOWLEDGE_POINT_CLASSIFICATION_STEPS({ isEdit: false })}
      header="Add new Classification"
      triggerButton={<Button>+ Classification</Button>}
      initialDialogData={[]}
    />
  )
}
