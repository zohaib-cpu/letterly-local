import * as yup from 'yup'
import { COACH_DIALOG_SCHEMA } from './schemas'

export type CoachDialogFormData = yup.InferType<typeof COACH_DIALOG_SCHEMA>

export interface CoachDialogProps {
  isEdit: boolean
}
