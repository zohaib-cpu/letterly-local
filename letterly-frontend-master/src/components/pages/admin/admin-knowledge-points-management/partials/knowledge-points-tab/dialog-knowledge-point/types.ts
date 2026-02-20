import * as yup from 'yup'
import { KNOWLEDGE_POINT_DIALOG_SCHEMA } from './schemas'

export type KnowledgePointFormData = yup.InferType<typeof KNOWLEDGE_POINT_DIALOG_SCHEMA>

export interface KnowledgePointDialogProps {
  isEdit: boolean
}
