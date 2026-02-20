import { ACCESS_CODE_SCHEMA, CREDENTIALS_FORM_SCHEMA } from './schemas'
import * as yup from 'yup'

export type CredentialsFormData = yup.InferType<typeof CREDENTIALS_FORM_SCHEMA>

export type CodeFormData = yup.InferType<typeof ACCESS_CODE_SCHEMA>
