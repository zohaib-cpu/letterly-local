import * as yup from 'yup'
import { COPY_RELATION_DIALOG_SCHEMA } from './schemas'

export type CopyRelationFormData = yup.InferType<typeof COPY_RELATION_DIALOG_SCHEMA>
