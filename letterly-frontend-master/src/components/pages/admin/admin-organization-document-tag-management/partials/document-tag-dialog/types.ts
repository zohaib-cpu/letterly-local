import * as yup from 'yup'
import { DOCUMENT_TAG_DIALOG_SCHEMA } from './schemas'

export type DocumentTagFormData = yup.InferType<typeof DOCUMENT_TAG_DIALOG_SCHEMA>

export interface DocumentTagDialogProps {
  isEdit: boolean
}
