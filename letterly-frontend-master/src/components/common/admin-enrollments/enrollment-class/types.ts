import * as yup from 'yup'
import { ADD_ENROLLMENT_CLASS_SCHEMA } from './schemas'

export type AddEnrollmentClassFormData = yup.InferType<typeof ADD_ENROLLMENT_CLASS_SCHEMA>

export type AddEnrollmentClassType = {
  id?: number
}
