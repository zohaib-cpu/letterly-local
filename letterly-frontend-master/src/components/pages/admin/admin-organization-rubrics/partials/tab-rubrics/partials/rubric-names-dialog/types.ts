import * as yup from 'yup'
import { RUBRIC_NAME_SCHEMA } from './schemas'

export type RubricNameFormData = yup.InferType<typeof RUBRIC_NAME_SCHEMA>

export interface RubricNameDialogProps {
  isEdit: boolean
}
