import * as yup from 'yup'
import {
  ERROR_MESSAGES,
  FORM_FIELD
} from '@/components/common/student-assignments-dialogs/student-essay/consts'
import {
  isSlateDescendantArray,
  SlateDescendant
} from '@/components/common/form/dialog-form/utils/is-slate-descendant-array'

export interface WordLimits {
  essayWordLimitMin?: number
  essayWordLimitMax?: number
}

export const getWordLimits = (limits: WordLimits) => {
  // Use API limits if provided, otherwise use defaults
  // If limit is 0, it means no limit for that boundary
  const minLimit = limits.essayWordLimitMin ?? undefined
  const maxLimit = limits.essayWordLimitMax ?? undefined

  return {
    min: minLimit === 0 ? null : (minLimit ?? null),
    max: maxLimit === 0 ? null : (maxLimit ?? null)
  }
}

export const generateErrorMessage = (minLimit: number | null, maxLimit: number | null): string => {
  if (minLimit !== null && maxLimit !== null) {
    return `Essay must be between ${minLimit} and ${maxLimit} words`
  } else if (minLimit !== null) {
    return `Essay must be at least ${minLimit} words`
  } else if (maxLimit !== null) {
    return `Essay must be no more than ${maxLimit} words`
  } else {
    return 'Invalid essay length'
  }
}

export const createStudentEssayFormSchema = (_wordLimits: WordLimits = {}) => {
  // NOTE:
  // Word count validation is intentionally handled in the submit handler
  // so that draft "Save work" actions can ignore minimum/maximum limits.
  // The schema is responsible only for validating the editor value shape.

  return yup
    .object({
      [FORM_FIELD.STUDENT_ESSAY]: yup
        .mixed<SlateDescendant[]>()
        .test(
          'is-slate-descendant-array',
          ERROR_MESSAGES.INVALID_ESSAY_FORMAT,
          isSlateDescendantArray
        )
    })
    .required()
}

// Backwards compatibility - keep the static schema for existing usage
export const STUDENT_ESSAY_FORM_SCHEMA = createStudentEssayFormSchema()
