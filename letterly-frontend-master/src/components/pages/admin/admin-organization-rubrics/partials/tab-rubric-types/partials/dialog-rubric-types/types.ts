import * as yup from 'yup'
import { RUBRIC_TYPE_SCHEMA } from './schemas'

export type RubricTypeFormData = yup.InferType<typeof RUBRIC_TYPE_SCHEMA>

export interface RubricTypeDialogProps {
  isEdit: boolean
}
