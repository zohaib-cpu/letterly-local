import * as yup from 'yup'
import { ASSIGNMENT_DIALOG_SCHEMA } from './schemas'

export type AssignmentDialogFormData = yup.InferType<typeof ASSIGNMENT_DIALOG_SCHEMA>

export interface AssignmentDialogProps {
  isEdit: boolean
}
