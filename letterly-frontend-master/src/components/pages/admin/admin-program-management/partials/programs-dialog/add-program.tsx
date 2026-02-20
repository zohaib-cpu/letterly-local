'use client'

import { Button } from '@/components/ui/button'
import DialogFormProvider from '@/components/common/form/dialog-form/dialog-form'
import { PROGRAM_STEPS } from './steps'
import React from 'react'

export const AddProgram: React.FC = () => {
  return (
    <DialogFormProvider
      steps={PROGRAM_STEPS({ isEdit: false })}
      header="Add Program"
      triggerButton={
        <div className="flex mt-4">
          <Button className="ml-auto">+ Program</Button>
        </div>
      }
      initialDialogData={[]}
    />
  )
}
