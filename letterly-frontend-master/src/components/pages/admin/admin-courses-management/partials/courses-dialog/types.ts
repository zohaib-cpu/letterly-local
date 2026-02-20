import * as yup from 'yup'
import { COURSE_SCHEMA } from './schemas'

export type CourseFormData = yup.InferType<typeof COURSE_SCHEMA>

export interface CourseDialogProps {
  isEdit: boolean
}
