import * as yup from 'yup'
import { GUARDIANS_FORM_SCHEMA } from './schemas'

export type GuardiansFormData = yup.InferType<typeof GUARDIANS_FORM_SCHEMA>
