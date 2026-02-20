import * as yup from 'yup'
import { ASSIGN_COACH_SCHEMA } from './schemas'

export type AssignCoachFormData = yup.InferType<typeof ASSIGN_COACH_SCHEMA>
