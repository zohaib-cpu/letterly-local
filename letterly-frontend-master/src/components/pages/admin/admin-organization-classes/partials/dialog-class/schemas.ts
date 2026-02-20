import * as yup from 'yup'
import { fileValidation, imageValidation } from '../../../../../../utils/validation/yup-schemas'
import { FORM_FIELD, FORM_LABEL, ERROR_MESSAGES, DESCRIPTION_MAX_CHAR } from './consts'
import { Option } from '@/components/common/form/components/form-select'

export const CLASS_DIALOG_SCHEMA = yup.object().shape({
  [FORM_FIELD.CLASS_COACH]: yup
    .mixed<Option>()
    .nullable()
    .label(FORM_LABEL[FORM_FIELD.CLASS_COACH]),
  [FORM_FIELD.CLONE_CLASS]: yup.mixed<Option>().label(FORM_LABEL[FORM_FIELD.CLONE_CLASS]),

  [FORM_FIELD.CLASS_STATUS.TEMPLATE]: yup
    .boolean()
    .strict()
    .label(FORM_LABEL[FORM_FIELD.CLASS_STATUS.TEMPLATE])
    .required(),

  [FORM_FIELD.CLASS_NAME]: yup
    .string()
    .required('Class name is a required field')
    .min(3)
    .max(100)
    .label(FORM_LABEL[FORM_FIELD.CLASS_NAME]),

  [FORM_FIELD.CLASS_STATUS.ACTIVE]: yup
    .boolean()
    .strict()
    .label(FORM_LABEL[FORM_FIELD.CLASS_STATUS.ACTIVE])
    .required(),

  [FORM_FIELD.CLASS_STATUS.CLOSED]: yup
    .boolean()
    .strict()
    .label(FORM_LABEL[FORM_FIELD.CLASS_STATUS.CLOSED])
    .required(),

  [FORM_FIELD.CLASS_STATUS.ARCHIVED]: yup
    .boolean()
    .strict()
    .label(FORM_LABEL[FORM_FIELD.CLASS_STATUS.ARCHIVED])
    .required(),

  [FORM_FIELD.CLASS_LARGE_PICTURE]: imageValidation,
  [FORM_FIELD.CLASS_SMALL_PICTURE]: imageValidation,
  [FORM_FIELD.CLASS_STUDENT_FILES]: fileValidation,
  [FORM_FIELD.CLASS_COACH_FILES]: fileValidation,

  // Date fields: Required for bootcamp classes, optional for subscription classes
  // Validation is handled conditionally in the component based on class type
  [FORM_FIELD.CLASS_START_DATE]: yup
    .date()
    .nullable()
    .optional()
    .label(FORM_LABEL[FORM_FIELD.CLASS_START_DATE]),

  [FORM_FIELD.CLASS_START_TIME]: yup
    .string()
    .nullable()
    .optional()
    .label(FORM_LABEL[FORM_FIELD.CLASS_START_TIME]),

  [FORM_FIELD.CLASS_END_DATE]: yup
    .date()
    .nullable()
    .optional()
    .test('future-date', ERROR_MESSAGES.CLASS_END_DATE_FUTURE, function (value) {
      // Only validate if value is provided
      if (!value) return true
      return value >= new Date()
    })
    .test('after-start-date', ERROR_MESSAGES.CLASS_END_DATE_AFTER_START, function (value) {
      // Only validate if both values are provided
      if (!value) return true
      const startDate = this.parent[FORM_FIELD.CLASS_START_DATE]
      if (!startDate) return true
      return value >= startDate
    })
    .label(FORM_LABEL[FORM_FIELD.CLASS_END_DATE]),

  [FORM_FIELD.CLASS_END_TIME]: yup
    .string()
    .nullable()
    .optional()
    .label(FORM_LABEL[FORM_FIELD.CLASS_END_TIME]),

  [FORM_FIELD.ORDER]: yup
    .number()
    .transform((value) => (isNaN(value) ? undefined : value))
    .min(0)
    .required('Order is a required field')
    .label(FORM_LABEL[FORM_FIELD.ORDER]),

  [FORM_FIELD.CLASS_DESCRIPTION]: yup
    .string()
    .max(DESCRIPTION_MAX_CHAR)
    .label(FORM_LABEL[FORM_FIELD.CLASS_DESCRIPTION]),

  [FORM_FIELD.RUBRIC]: yup.mixed<Option>().nullable().label(FORM_LABEL[FORM_FIELD.RUBRIC]),

  // Changed from array to single select - previous multi-select code commented out below
  [FORM_FIELD.CLASS_COURSES]: yup
    .mixed<Option>()
    .required('A Course must be selected')
    .label(FORM_LABEL[FORM_FIELD.CLASS_COURSES]),
  // Previous multi-select schema (commented out):
  // [FORM_FIELD.CLASS_COURSES]: yup
  //   .array()
  //   .of(yup.mixed<Option>())
  //   .nullable()
  //   .label(FORM_LABEL[FORM_FIELD.CLASS_COURSES]),

  [FORM_FIELD.CLASS_OVERVIEW]: yup
    .string()
    .nullable()
    .optional()
    .label(FORM_LABEL[FORM_FIELD.CLASS_OVERVIEW]),

  [FORM_FIELD.WHAT_YOULL_LEARN]: yup
    .array()
    .of(yup.string())
    .min(1, 'At least one learning objective is required')
    .max(10, 'Maximum 10 learning objectives allowed')
    .test(
      'at-least-one-non-empty',
      'At least one learning objective is required',
      function (value) {
        if (!value || value.length === 0) return false
        // Check if at least one item is non-empty
        return value.some((item) => item && item.trim().length > 0)
      }
    )
    .required('At least one learning objective is required')
    .label(FORM_LABEL[FORM_FIELD.WHAT_YOULL_LEARN]),

  [FORM_FIELD.BYLINE_TEXT]: yup
    .string()
    .nullable()
    .optional()
    .label(FORM_LABEL[FORM_FIELD.BYLINE_TEXT]),

  [FORM_FIELD.SHOW_UPGRADE_TO_BOOTCAMP]: yup
    .boolean()
    .optional()
    .label(FORM_LABEL[FORM_FIELD.SHOW_UPGRADE_TO_BOOTCAMP]),

  [FORM_FIELD.SHOW_INSTRUCTOR_ON_BYLINE]: yup
    .boolean()
    .optional()
    .label(FORM_LABEL[FORM_FIELD.SHOW_INSTRUCTOR_ON_BYLINE]),

  [FORM_FIELD.RELATED_BOOTCAMP_COURSE_ID]: yup
    .mixed<Option>()
    .nullable()
    .optional()
    .label(FORM_LABEL[FORM_FIELD.RELATED_BOOTCAMP_COURSE_ID]),

  showTextOnByline: yup.boolean().optional().label('Show Text on Byline')
})
