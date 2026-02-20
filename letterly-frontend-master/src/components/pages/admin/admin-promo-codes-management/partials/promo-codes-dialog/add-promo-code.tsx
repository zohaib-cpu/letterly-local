'use client'

import { Button } from '@/components/ui/button'
import DialogFormProvider from '@/components/common/form/dialog-form/dialog-form'
import { PROMO_CODE_STEPS } from './steps'
import React from 'react'

export const AddPromoCode: React.FC = () => {
  return (
    <DialogFormProvider
      steps={PROMO_CODE_STEPS({ isEdit: false })}
      header="Add Promo Code"
      triggerButton={
        <div className="flex mt-4">
          <Button className="ml-auto">+ Promo Code</Button>
        </div>
      }
      initialDialogData={[]}
    />
  )
}
