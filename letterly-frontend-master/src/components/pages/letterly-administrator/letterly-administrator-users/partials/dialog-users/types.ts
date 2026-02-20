import * as yup from 'yup'
import { USER_FORM_SCHEMA } from './schemas'

export type UserFormData = yup.InferType<typeof USER_FORM_SCHEMA>

export interface UserDialogProps {
  isEdit: boolean
}
