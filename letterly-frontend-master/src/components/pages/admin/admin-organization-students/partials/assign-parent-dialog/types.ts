import * as yup from 'yup'
import { ASSIGN_PARENT_SCHEMA } from './schemas'

export type AssignParentFormData = yup.InferType<typeof ASSIGN_PARENT_SCHEMA>
