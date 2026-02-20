import * as yup from 'yup'
import { KNOWLEDGE_POINT_OWNER_DIALOG_SCHEMA } from './schemas'

export type KnowledgePointOwnerFormData = yup.InferType<typeof KNOWLEDGE_POINT_OWNER_DIALOG_SCHEMA>
