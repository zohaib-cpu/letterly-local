import * as yup from 'yup'
import { NEW_PASSWORD_FORM_SCHEMA } from './schemas'

export type NewPasswordFormData = yup.InferType<typeof NEW_PASSWORD_FORM_SCHEMA>
