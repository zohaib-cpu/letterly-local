import * as yup from 'yup'
import { FORM_FIELD, FORM_LABEL, DESCRIPTION_MAX_CHAR } from './consts'
import { Option } from '../form/components/form-select'

export const LESSON_DIALOG_SCHEMA = yup.object().shape({
  // Class field: required but may be hidden in UI when currentClassId is provided
  [FORM_FIELD.LESSON_CLASS]: yup
    .mixed<Option>()
    .required()
    .label(FORM_LABEL[FORM_FIELD.LESSON_CLASS]),

  // Removed fields kept as optional for backward compatibility:
  // - LESSON_COACH (removed from UI, set to null in submit handlers)
  // - LESSON_PICTURE (removed from UI)
  // - LESSON_STUDENT_FILES (removed from UI)
  // - LESSON_COACH_FILES (removed from UI)
  // - RUBRIC (removed from UI, set to null in submit handlers)
  // - LESSON_STATUS.CLOSED (removed from UI, set to false in submit handlers)
  // - LESSON_STATUS.ARCHIVED (removed from UI, set to false in submit handlers)

  [FORM_FIELD.PUBLICATION_TYPE]: yup
    .mixed<Option>()
    .required()
    .label(FORM_LABEL[FORM_FIELD.PUBLICATION_TYPE]),

  [FORM_FIELD.LESSON_NAME]: yup
    .string()
    .required()
    .min(3)
    .max(100)
    .label(FORM_LABEL[FORM_FIELD.LESSON_NAME]),

  [FORM_FIELD.LESSON_STATUS.ACTIVE]: yup
    .boolean()
    .required()
    .strict()
    .label(FORM_LABEL[FORM_FIELD.LESSON_STATUS.ACTIVE]),

  [FORM_FIELD.LESSON_DESCRIPTION]: yup
    .string()
    .max(DESCRIPTION_MAX_CHAR)
    .nullable()
    .optional()
    .label(FORM_LABEL[FORM_FIELD.LESSON_DESCRIPTION]),

  [FORM_FIELD.ORDER]: yup
    .number()
    .transform((value) => (isNaN(value) ? undefined : value))
    .min(0)
    .required()
    .label(FORM_LABEL[FORM_FIELD.ORDER])
})
