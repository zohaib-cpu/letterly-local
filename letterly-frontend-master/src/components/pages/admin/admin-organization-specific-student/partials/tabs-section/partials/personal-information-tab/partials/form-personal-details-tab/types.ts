import * as yup from 'yup'
import { PERSONAL_DETAILS_FORM_SCHEMA } from './schemas'

export type PersonalDetailsFormData = yup.InferType<typeof PERSONAL_DETAILS_FORM_SCHEMA>
