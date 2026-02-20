import { COACH_ESSAY_FORM_SCHEMA } from './schemas'
import * as yup from 'yup'

export type CoachEssayFormData = yup.InferType<typeof COACH_ESSAY_FORM_SCHEMA>
