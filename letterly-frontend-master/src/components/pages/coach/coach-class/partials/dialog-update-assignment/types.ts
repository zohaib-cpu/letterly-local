import * as yup from 'yup'
import { UPDATE_ASSIGNMENT_FORM_SCHEMA } from './schemas'

export type UpdateAssignmentFormData = yup.InferType<typeof UPDATE_ASSIGNMENT_FORM_SCHEMA>
