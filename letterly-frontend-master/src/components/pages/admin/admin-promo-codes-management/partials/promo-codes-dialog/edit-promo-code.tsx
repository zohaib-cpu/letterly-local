import DialogFormProvider from '@/components/common/form/dialog-form/dialog-form'
import React from 'react'
import { DropdownMenuItem } from '@/components/ui/dropdown-menu'
import { PromoCodeExtendedDto } from '@/services/LetterlyApi'
import { PROMO_CODE_STEPS } from './steps'

interface EditPromoCodeProps {
  data: PromoCodeExtendedDto
}

export const EditPromoCode: React.FC<EditPromoCodeProps> = ({ data }) => {
  const { promoCode } = data

  return (
    <DialogFormProvider
      steps={PROMO_CODE_STEPS({ isEdit: true })}
      header={`Edit '${promoCode}' promo code`}
      triggerButton={<DropdownMenuItem onSelect={(e) => e.preventDefault()}>Edit</DropdownMenuItem>}
      initialDialogData={data}
    />
  )
}
