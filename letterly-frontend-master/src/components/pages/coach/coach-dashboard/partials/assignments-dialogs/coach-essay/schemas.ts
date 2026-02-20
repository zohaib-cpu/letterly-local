import * as yup from 'yup'
import { FORM_FIELD, ERROR_MESSAGES, FORM_FIELD_NAMES, GRADE_RANGE } from './consts'
import {
  isSlateDescendantArray,
  SlateDescendant
} from 'components/common/form/dialog-form/utils/is-slate-descendant-array'
import { KnowledgePointFeedback, KnowledgePointsMap } from '../types'

const skillShape = yup.object({
  [FORM_FIELD_NAMES.RUBRIC_TYPE]: yup.number().required(ERROR_MESSAGES.SKILL_ID_REQUIRED),
  [FORM_FIELD_NAMES.NAME]: yup.string().required(ERROR_MESSAGES.SKILL_NAME_REQUIRED),
  [FORM_FIELD_NAMES.GRADE]: yup
    .number()
    .min(GRADE_RANGE.MIN)
    .max(GRADE_RANGE.MAX)
    .required(ERROR_MESSAGES.SKILL_VALUE_REQUIRED)
})

const knowledgePointScoreShape = yup.object({
  [FORM_FIELD_NAMES.KNOWLEDGE_POINT_ID]: yup
    .number()
    .required(ERROR_MESSAGES.KNOWLEDGE_POINT_ID_REQUIRED),
  [FORM_FIELD_NAMES.GRADE]: yup
    .number()
    .min(GRADE_RANGE.MIN)
    .max(GRADE_RANGE.MAX)
    .required(ERROR_MESSAGES.GRADE_REQUIRED),
  [FORM_FIELD_NAMES.SOURCE]: yup.number()
})

export const COACH_ESSAY_FORM_SCHEMA = yup
  .object({
    // Essay content
    [FORM_FIELD.COACH_ESSAY]: yup
      .mixed<SlateDescendant[]>()
      .test(
        'is-slate-descendant-array',
        ERROR_MESSAGES.INVALID_ESSAY_FORMAT,
        isSlateDescendantArray
      )
      .required(),

    // Skills array
    [FORM_FIELD.COACH_SKILLS]: yup.array().of(skillShape).required(),

    // Knowledge points scores array
    [FORM_FIELD.COACH_KNOWLEDGE_POINTS_SCORES]: yup
      .array()
      .of(knowledgePointScoreShape)
      .required('Knowledge points are required.'),

    // Knowledge points object (comments)
    [FORM_FIELD.COACH_KNOWLEDGE_POINTS]: yup
      .object()
      .test(
        'validate-knowledge-points',
        ERROR_MESSAGES.FEEDBACK_REQUIRED,
        function (value: unknown) {
          if (!value) {
            return true
          }

          try {
            const points = value as KnowledgePointsMap
            Object.entries(points).forEach(([key, point]) => {
              if (!point || typeof point !== 'object') {
                throw new Error(`Invalid structure for key ${key}`)
              }

              const typedPoint = point as KnowledgePointFeedback
              if (!typedPoint.feedback || typeof typedPoint.feedback !== 'string') {
                throw new Error(`Missing or invalid feedback for key ${key}`)
              }

              if (!typedPoint.knowledgePoint || typeof typedPoint.knowledgePoint !== 'number') {
                throw new Error(`Missing or invalid knowledgePoint for key ${key}`)
              }

              if (
                typedPoint.sequenceOfText !== undefined &&
                typeof typedPoint.sequenceOfText !== 'string'
              ) {
                throw new Error(`Invalid sequenceOfText for key ${key}`)
              }
            })

            return true
          } catch (error) {
            if (error instanceof Error) {
              return this.createError({
                message: error.message
              })
            }
            return this.createError({
              message: 'Invalid knowledge points structure'
            })
          }
        }
      )
      .default({}),

    // Plagiarism fields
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

    // Feedback completion
    [FORM_FIELD.FEEDBACK_COMPLETE]: yup
      .boolean()
      .required(ERROR_MESSAGES.FEEDBACK_COMPLETION_REQUIRED)
      .when(FORM_FIELD.PLAGIARISM_DETECTED, {
        is: true,
        then: () =>
          yup.boolean().oneOf([false], ERROR_MESSAGES.FEEDBACK_INCOMPLETE_WITH_PLAGIARISM),
        otherwise: () => yup.boolean()
      }),

    // Publication fields
    [FORM_FIELD.RECOMMENDED_FOR_PUBLICATION]: yup
      .boolean()
      .required(ERROR_MESSAGES.PUBLICATION_RECOMMENDATION_REQUIRED)
      .when(FORM_FIELD.PLAGIARISM_DETECTED, {
        is: true,
        then: () => yup.boolean().oneOf([false], ERROR_MESSAGES.NO_PUBLICATION_WITH_PLAGIARISM),
        otherwise: () => yup.boolean()
      }),

    [FORM_FIELD.READY_TO_BE_PUBLISHED_AT]: yup
      .string()
      .when(FORM_FIELD.RECOMMENDED_FOR_PUBLICATION, {
        is: true,
        then: () => yup.string().required(ERROR_MESSAGES.PUBLICATION_DATE_REQUIRED),
        otherwise: () =>
          yup
            .string()
            .optional()
            .transform((value) => (value === '' ? undefined : value))
      })
  })
  .required()
