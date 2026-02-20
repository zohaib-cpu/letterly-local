import * as yup from 'yup'
import { RESET_PASSWORD_FORM_SCHEMA } from './schemas'

export type ResetPasswordFormData = yup.InferType<typeof RESET_PASSWORD_FORM_SCHEMA>
