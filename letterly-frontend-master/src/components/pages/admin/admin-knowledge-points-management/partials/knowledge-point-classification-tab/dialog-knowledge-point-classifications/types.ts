import * as yup from 'yup'
import { KNOWLEDGE_POINT_CLASSIFICATION_DIALOG_SCHEMA } from './schemas'

export type KnowledgePointClassificationFormData = yup.InferType<
  typeof KNOWLEDGE_POINT_CLASSIFICATION_DIALOG_SCHEMA
>

export interface KnowledgePointClassificationDialogProps {
  isEdit: boolean
}
