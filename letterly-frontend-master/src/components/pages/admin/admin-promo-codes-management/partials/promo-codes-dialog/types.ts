import * as yup from 'yup'
import { PROMO_CODE_SCHEMA } from './schemas'

export type PromoCodeFormData = yup.InferType<typeof PROMO_CODE_SCHEMA>

export interface PromoCodeDialogProps {
  isEdit: boolean
}
