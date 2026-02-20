import { COACH_WORKSHEET_FORM_SCHEMA } from './schemas'
import * as yup from 'yup'

export type CoachWorksheetFormData = yup.InferType<typeof COACH_WORKSHEET_FORM_SCHEMA>
