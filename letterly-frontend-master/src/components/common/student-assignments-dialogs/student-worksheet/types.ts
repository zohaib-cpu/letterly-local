import { STUDENT_WORKSHEET_FORM_SCHEMA } from './schemas'
import * as yup from 'yup'

export type StudentWorksheetFormData = yup.InferType<typeof STUDENT_WORKSHEET_FORM_SCHEMA>
