import * as yup from 'yup'
import { CLASS_DIALOG_SCHEMA } from './schemas'

export type ClassAddNewFormData = yup.InferType<typeof CLASS_DIALOG_SCHEMA>

export interface ClassDialogProps {
  isEdit: boolean
}
