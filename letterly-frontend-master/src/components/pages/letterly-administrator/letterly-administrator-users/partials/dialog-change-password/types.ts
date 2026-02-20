import * as yup from 'yup'
import { CHANGE_PASSWORD_FORM_SCHEMA } from './schemas'

export type ChangePasswordData = yup.InferType<typeof CHANGE_PASSWORD_FORM_SCHEMA>
