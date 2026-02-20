import * as yup from 'yup'
import { STUDENT_BIO_FORM_SCHEMA } from './schemas'

export type StudentBioFormData = yup.InferType<typeof STUDENT_BIO_FORM_SCHEMA>
