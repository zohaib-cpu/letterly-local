import * as yup from 'yup'
import { fileValidation, imageValidation } from '../../../utils/validation/yup-schemas'
import { FORM_FIELD, ERROR_MESSAGES, FORM_LABEL } from './consts'
import { Option } from '../form/components/form-select'
import { DocumentTagTypeDto } from '@/services/LetterlyApi'
import { Descendant } from 'slate'

const metaDataValueValidation = (fieldConfig: DocumentTagTypeDto) => {
  const baseSchema = (schema: any) =>
    fieldConfig.isRequired ? schema.required() : schema.nullable()

  if (fieldConfig.keywordValue !== null) {
    return yup.mixed().nullable()
  }

  switch (fieldConfig.fieldType?.fieldType) {
    case 'Image Upload':
      return fieldConfig.isRequired ? imageValidation.required() : imageValidation

    case 'Switch':
      return baseSchema(yup.boolean())

    case 'Input Text':
      return baseSchema(
        fieldConfig.attributeDataType?.code === 'INTEGER' ? yup.number() : yup.string()
      )

    default:
      return yup.mixed().nullable()
  }
}

export const ASSIGNMENT_DIALOG_SCHEMA = yup.object().shape({
  [FORM_FIELD.CLASS]: yup.mixed<Option>().required().label(FORM_LABEL[FORM_FIELD.CLASS]),
  [FORM_FIELD.ESSAY_WORD_LIMIT_MIN]: yup
    .number()
    .min(0)
    .max(100000)
    .label(FORM_LABEL[FORM_FIELD.ESSAY_WORD_LIMIT_MIN])
    .test(
      'min-less-than-or-equal-max',
      'Minimum word limit must be less than or equal to maximum word limit',
      function (value) {
        const { [FORM_FIELD.ESSAY_WORD_LIMIT_MAX]: max } = this.parent
        // If min or max is 0, skip the comparison (treat as "no limit")
        if (value == null || max == null) return true
        if (value === 0 || max === 0) return true
        return value <= max
      }
    )
    .test(
      'video-duration-format',
      'Please enter duration in mm:ss format (e.g., 02:30)',
      function (value) {
        const { [FORM_FIELD.ASSIGNMENT_TYPE]: assignmentType } = this.parent
        // Only validate format for video assignments
        if (assignmentType?.id === 4 || assignmentType?.value === 4) {
          if (value == null) return true
          // Convert seconds back to mm:ss to validate format
          const minutes = Math.floor(value / 60)
          const seconds = value % 60
          const formatted = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
          return /^\d{1,2}:\d{2}$/.test(formatted)
        }
        return true
      }
    )
    .test(
      'video-duration-range',
      'Video duration must be between 00:05 and 10:00',
      function (value) {
        const { [FORM_FIELD.ASSIGNMENT_TYPE]: assignmentType } = this.parent
        // Only validate range for video assignments
        if (assignmentType?.id === 4 || assignmentType?.value === 4) {
          if (value == null) return true
          return value >= 5 && value <= 600
        }
        return true
      }
    ),
  [FORM_FIELD.ESSAY_WORD_LIMIT_MAX]: yup
    .number()
    .min(0)
    .max(100000)
    .label(FORM_LABEL[FORM_FIELD.ESSAY_WORD_LIMIT_MAX])
    .test(
      'max-greater-than-or-equal-min',
      'Maximum word limit must be greater than or equal to minimum word limit',
      function (value) {
        const { [FORM_FIELD.ESSAY_WORD_LIMIT_MIN]: min } = this.parent
        // If min or max is 0, skip the comparison (treat as "no limit")
        if (value == null || min == null) return true
        if (value === 0 || min === 0) return true
        return value >= min
      }
    )
    .test(
      'video-duration-format',
      'Please enter duration in mm:ss format (e.g., 02:30)',
      function (value) {
        const { [FORM_FIELD.ASSIGNMENT_TYPE]: assignmentType } = this.parent
        // Only validate format for video assignments
        if (assignmentType?.id === 4 || assignmentType?.value === 4) {
          if (value == null) return true
          // Convert seconds back to mm:ss to validate format
          const minutes = Math.floor(value / 60)
          const seconds = value % 60
          const formatted = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
          return /^\d{1,2}:\d{2}$/.test(formatted)
        }
        return true
      }
    )
    .test(
      'video-duration-range',
      'Video duration must be between 00:05 and 10:00',
      function (value) {
        const { [FORM_FIELD.ASSIGNMENT_TYPE]: assignmentType } = this.parent
        // Only validate range for video assignments
        if (assignmentType?.id === 4 || assignmentType?.value === 4) {
          if (value == null) return true
          return value >= 5 && value <= 600
        }
        return true
      }
    ),
  [FORM_FIELD.ASSIGNMENT_TYPE]: yup
    .mixed<Option>()
    .required()
    .label(FORM_LABEL[FORM_FIELD.ASSIGNMENT_TYPE]),
  [FORM_FIELD.ASSIGNMENT_CLASSIFICATION]: yup
    .mixed<Option>()
    .required()
    .label(FORM_LABEL[FORM_FIELD.ASSIGNMENT_CLASSIFICATION]),
  [FORM_FIELD.DIFFICULTY_LEVEL]: yup
    .mixed<Option>()
    .required()
    .label(FORM_LABEL[FORM_FIELD.DIFFICULTY_LEVEL]),
  [FORM_FIELD.TOTAL_ROUNDS]: yup
    .mixed<Option>()
    .test(
      'required-unless-lesson',
      `${FORM_LABEL[FORM_FIELD.TOTAL_ROUNDS]} is required`,
      function (value) {
        const { [FORM_FIELD.ASSIGNMENT_TYPE]: assignmentType } = this.parent
        const isLessonType = assignmentType?.label?.toLowerCase().includes('lesson') || false
        // If it's a lesson type, field is optional
        if (isLessonType) return true
        // Otherwise, field is required
        return value != null
      }
    )
    .label(FORM_LABEL[FORM_FIELD.TOTAL_ROUNDS]),
  [FORM_FIELD.CLASS_TOPIC]: yup
    .mixed<Option>()
    .required()
    .label(FORM_LABEL[FORM_FIELD.CLASS_TOPIC]),
  [FORM_FIELD.RUBRIC]: yup.mixed<Option>().nullable().label(FORM_LABEL[FORM_FIELD.RUBRIC]),
  [FORM_FIELD.TITLE]: yup.string().required().min(3).max(100).label(FORM_LABEL[FORM_FIELD.TITLE]),
  [FORM_FIELD.COACH_FILES]: fileValidation,
  [FORM_FIELD.STUDENT_FILES]: fileValidation,
  [FORM_FIELD.DUE_DATE]: yup.date().required().label(FORM_LABEL[FORM_FIELD.DUE_DATE]),
  [FORM_FIELD.DUE_DATE_TIME]: yup.string().required().label(FORM_LABEL[FORM_FIELD.DUE_DATE_TIME]),
  [FORM_FIELD.DESCRIPTION]: yup
    .array()
    .of(yup.mixed<Descendant>())
    .nullable()
    .label(FORM_LABEL[FORM_FIELD.DESCRIPTION]),
  [FORM_FIELD.INSTRUCTIONS]: yup
    .array()
    .of(yup.mixed<Descendant>())
    .nullable()
    .label(FORM_LABEL[FORM_FIELD.INSTRUCTIONS]),
  [FORM_FIELD.TURN_AROUND_TIME]: yup
    .number()
    .transform((value) => (isNaN(value) ? undefined : value))
    .min(1)
    .test(
      'required-unless-lesson',
      `${FORM_LABEL[FORM_FIELD.TURN_AROUND_TIME]} is required`,
      function (value) {
        const { [FORM_FIELD.ASSIGNMENT_TYPE]: assignmentType } = this.parent
        const isLessonType = assignmentType?.label?.toLowerCase().includes('lesson') || false
        // If it's a lesson type, field is optional
        if (isLessonType) return true
        // Otherwise, field is required
        return value != null && value >= 1
      }
    )
    .label(FORM_LABEL[FORM_FIELD.TURN_AROUND_TIME]),
  [FORM_FIELD.ORDER]: yup.number().min(0).required().label(FORM_LABEL[FORM_FIELD.ORDER]),
  [FORM_FIELD.PUBLISHING_ALLOWED]: yup.boolean().required().default(false),
  [FORM_FIELD.ASSIGNMENT_ACTIVE]: yup.boolean().required().default(true),
  [FORM_FIELD.IS_FREE]: yup.boolean().required().default(false),
  [FORM_FIELD.DOCUMENT_TAGS]: yup.array().of(
    yup.object().shape({
      documentTagTypeId: yup.number().required(ERROR_MESSAGES.FIELD_REQUIRED),
      metaDataValue: yup
        .mixed()
        .nullable()
        .test('field-type-validation', ERROR_MESSAGES.FILE_VALIDATION_FAILED, function (value) {
          const { parent } = this
          const tagConfig = this?.options?.context?.documentTags?.find(
            (tag: DocumentTagTypeDto) => Number(tag.id) === parent.documentTagTypeId
          )

          if (!tagConfig) return true

          if (tagConfig.fieldType?.fieldType === 'Select') {
            const validation = tagConfig.isRequired
              ? yup.mixed<Option>().required()
              : yup.mixed<Option>().nullable()

            try {
              validation.validateSync(value)
              return true
            } catch (err: any) {
              return this.createError({ message: err.message })
            }
          }

          try {
            metaDataValueValidation(tagConfig).validateSync(value)
            return true
          } catch (err: any) {
            return this.createError({ message: err.message })
          }
        })
    })
  )
})
