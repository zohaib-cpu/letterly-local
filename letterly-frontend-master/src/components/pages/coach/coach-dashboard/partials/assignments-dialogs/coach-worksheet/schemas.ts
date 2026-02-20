import * as yup from 'yup'
import { FORM_FIELD, ERROR_MESSAGES, FORM_FIELD_NAMES, GRADE_RANGE } from './consts'

interface CoachWorksheetFileUploadField {
  filesToUpload: File[]
  filesToRemove: number[]
  initialFiles: number[]
}

const isFile = (value: any): value is File => {
  return value instanceof File
}

export const COACH_WORKSHEET_FORM_SCHEMA = yup
  .object({
    [FORM_FIELD.COACH_SKILLS]: yup.array().of(
      yup.object({
        [FORM_FIELD_NAMES.RUBRIC_TYPE]: yup.number().required(ERROR_MESSAGES.SKILL_ID_REQUIRED),
        [FORM_FIELD_NAMES.NAME]: yup.string().required(ERROR_MESSAGES.SKILL_NAME_REQUIRED),
        [FORM_FIELD_NAMES.GRADE]: yup
          .number()
          .min(GRADE_RANGE.MIN)
          .max(GRADE_RANGE.MAX)
          .required(ERROR_MESSAGES.SKILL_VALUE_REQUIRED)
      })
    ),
    [FORM_FIELD.COACH_KNOWLEDGE_POINTS_SCORES]: yup.array().of(
      yup.object({
        [FORM_FIELD_NAMES.KNOWLEDGE_POINT_ID]: yup
          .number()
          .required(ERROR_MESSAGES.KNOWLEDGE_POINT_ID_REQUIRED),
        [FORM_FIELD_NAMES.GRADE]: yup
          .number()
          .min(GRADE_RANGE.MIN)
          .max(GRADE_RANGE.MAX)
          .required(ERROR_MESSAGES.GRADE_REQUIRED)
      })
    ),
    [FORM_FIELD.PLAGIARISM_DETECTED]: yup
      .boolean()
      .required(ERROR_MESSAGES.PLAGIARISM_DETECTION_REQUIRED),

    [FORM_FIELD.PLAGIARIZED_DATE]: yup.string().when(FORM_FIELD.PLAGIARISM_DETECTED, {
      is: true,
      then: () => yup.string().required(ERROR_MESSAGES.PLAGIARISM_DATE_REQUIRED),
      otherwise: () =>
        yup
          .string()
          .optional()
          .transform((value) => (value === '' ? undefined : value))
    }),

    [FORM_FIELD.FEEDBACK_COMPLETE]: yup
      .boolean()
      .required(ERROR_MESSAGES.FEEDBACK_COMPLETION_REQUIRED)
      .when(FORM_FIELD.PLAGIARISM_DETECTED, {
        is: true,
        then: () =>
          yup.boolean().oneOf([false], ERROR_MESSAGES.FEEDBACK_INCOMPLETE_WITH_PLAGIARISM),
        otherwise: () => yup.boolean()
      }),

    [FORM_FIELD.COACH_WORKSHEET]: yup
      .object()
      .shape({
        filesToUpload: yup
          .array()
          .of(
            yup
              .mixed<File>()
              .required()
              .test('is-file', 'Must be a File object', (value) => {
                return isFile(value)
              })
              .test('file-size', 'File is too large', (value) => {
                return isFile(value) && value.size <= 20 * 1024 * 1024 // 20MB
              })
              .test('file-type', 'Invalid file type', (value) => {
                return (
                  isFile(value) &&
                  [
                    'application/pdf',
                    'application/msword',
                    'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
                  ].includes(value.type)
                )
              })
          )
          .required('Files array is required')
          .default([]),
        filesToRemove: yup
          .array()
          .of(yup.number().required())
          .required('FilesToRemove array is required')
          .default([]),
        initialFiles: yup.array().of(yup.number().required()).default([])
      })
      .required()
      .test('has-files', 'At least one file is required', function (value: any): boolean {
        if (!value) return false

        const isValidValue = (v: any): v is CoachWorksheetFileUploadField => {
          return (
            v &&
            Array.isArray(v.filesToUpload) &&
            Array.isArray(v.filesToRemove) &&
            Array.isArray(v.initialFiles)
          )
        }

        if (!isValidValue(value)) return false

        const validUploadedFiles = value.filesToUpload.filter((file): file is File => isFile(file))

        const validInitialFiles = value.initialFiles.filter(
          (id): id is number => typeof id === 'number' && !isNaN(id)
        )

        const validFilesToRemove = value.filesToRemove.filter(
          (id): id is number => typeof id === 'number' && !isNaN(id)
        )

        const remainingInitialFiles = validInitialFiles.filter(
          (id) => !validFilesToRemove.includes(id)
        ).length

        const hasValidFiles = validUploadedFiles.length > 0 || remainingInitialFiles > 0

        return hasValidFiles
      })
  })
  .required()
