import { DialogStep } from '@/components/common/form/dialog-form/dialog-form'
import React from 'react'
import { PromoCodeDialogProps } from './types'
import { PromoCodeDialog } from './partials/promo-code-dialog'

export const PROMO_CODE_STEPS = (props: PromoCodeDialogProps): DialogStep[] => [
  {
    content: React.createElement(PromoCodeDialog, props),
    dialogContentStyles: 'max-w-2xl'
  }
]
