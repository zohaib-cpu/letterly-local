import * as yup from 'yup'
import { STUDENT_DETAILS_FORM_SCHEMA } from './schemas'

export type StudentDetailsFormData = yup.InferType<typeof STUDENT_DETAILS_FORM_SCHEMA>
