import * as yup from 'yup'
import { ERROR_MESSAGES, FORM_FIELD, FORM_LABEL } from './consts'
import { phoneNumberSchema } from '@/utils/validation/yup-schemas'
import { SHARED_FORM_FIELD } from '@/components/common/form/shared-form-fields/consts'

export const STUDENT_DETAILS_FORM_SCHEMA = yup
  .object({
    [FORM_FIELD.FIRST_NAME]: yup.string().label(FORM_LABEL[FORM_FIELD.FIRST_NAME]).required(),
    [FORM_FIELD.LAST_NAME]: yup.string().label(FORM_LABEL[FORM_FIELD.LAST_NAME]).required(),
    [SHARED_FORM_FIELD.PHONE_NUMBER]: phoneNumberSchema,
    [FORM_FIELD.DATE_OF_BIRTH]: yup
      .mixed()
      .label(FORM_LABEL[FORM_FIELD.DATE_OF_BIRTH])
      .nullable()
      .transform((_, originalValue) => {
        if (!originalValue) return undefined
        return originalValue instanceof Date ? originalValue : new Date(originalValue)
      })
      .test('is-date', ERROR_MESSAGES.INVALID_DATE, (value) => {
        if (!value) return true
        return value instanceof Date && !isNaN(value.getTime())
      })
      .test('is-not-future', ERROR_MESSAGES.FUTURE_DATE, (value) => {
        if (!value) return true
        return value <= new Date()
      }),
    [FORM_FIELD.EMAIL]: yup.string().label(FORM_LABEL[FORM_FIELD.EMAIL]).email().required()
  })
  .required()
