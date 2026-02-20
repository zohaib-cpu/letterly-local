import * as yup from 'yup'
import { CLONE_ASSIGNMENT_SCHEMA } from './schemas'

export type CloneAssignmentFormData = yup.InferType<typeof CLONE_ASSIGNMENT_SCHEMA>
