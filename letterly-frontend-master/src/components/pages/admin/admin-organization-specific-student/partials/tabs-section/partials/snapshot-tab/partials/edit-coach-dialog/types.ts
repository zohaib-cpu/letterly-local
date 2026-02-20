import * as yup from 'yup'
import { EDIT_COACH_SCHEMA } from './schemas'

export type EditCoachFormData = yup.InferType<typeof EDIT_COACH_SCHEMA>
