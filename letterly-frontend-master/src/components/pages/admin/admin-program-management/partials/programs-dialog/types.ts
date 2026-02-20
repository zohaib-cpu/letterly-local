import * as yup from 'yup'
import { PROGRAM_SCHEMA } from './schemas'

export type ProgramFormData = yup.InferType<typeof PROGRAM_SCHEMA>

export interface ProgramDialogProps {
  isEdit: boolean
}
