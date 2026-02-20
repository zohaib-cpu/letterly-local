import * as yup from 'yup'
import { NEW_STUDENT_DIALOG_SCHEMA } from './schemas'

export type StudentAddNewFormData = yup.InferType<typeof NEW_STUDENT_DIALOG_SCHEMA>
