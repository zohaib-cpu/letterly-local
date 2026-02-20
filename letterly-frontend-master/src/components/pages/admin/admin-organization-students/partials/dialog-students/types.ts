import * as yup from 'yup'
import { STUDENT_FORM_SCHEMA } from './schemas'

export type StudentFormData = yup.InferType<typeof STUDENT_FORM_SCHEMA>

export interface StudentDialogProps {
  isEdit: boolean
}
