'use client'

import { Button } from '@/components/ui/button'
import DialogFormProvider from 'components/common/form/dialog-form/dialog-form'
import { KNOWLEDGE_POINTS_STEPS } from './steps'
import React from 'react'

export const DialogKnowledgePointCreate: React.FC = () => {
  return (
    <DialogFormProvider
      steps={KNOWLEDGE_POINTS_STEPS({ isEdit: false })}
      header="Add new Knowledge Point"
      triggerButton={<Button>+ Knowledge Point</Button>}
      initialDialogData={[]}
    />
  )
}
