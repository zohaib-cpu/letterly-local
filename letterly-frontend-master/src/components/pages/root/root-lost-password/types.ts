import * as yup from 'yup'
import { LOST_PASSWORD_FORM_SCHEMA } from './schemas'

export type LostPasswordFormData = yup.InferType<typeof LOST_PASSWORD_FORM_SCHEMA>
