import * as yup from 'yup'
import { ERROR_MESSAGES, FORM_FIELD, FORM_LABEL } from './consts'
import { phoneNumberSchema } from '@/utils/validation/yup-schemas'
import { SHARED_FORM_FIELD } from '@/components/common/form/shared-form-fields/consts'

export const PERSONAL_DETAILS_FORM_SCHEMA = yup
  .object({
    [FORM_FIELD.FIRST_NAME]: yup.string().label(FORM_LABEL[FORM_FIELD.FIRST_NAME]).required(),
    [FORM_FIELD.LAST_NAME]: yup.string().label(FORM_LABEL[FORM_FIELD.LAST_NAME]).required(),
    [SHARED_FORM_FIELD.PHONE_NUMBER]: phoneNumberSchema,
    [FORM_FIELD.DATE_OF_BIRTH]: yup
      .string()
      .label(FORM_LABEL[FORM_FIELD.DATE_OF_BIRTH])
      .nullable()
      .test('is-date', ERROR_MESSAGES.DATE_OF_BIRTH_INVALID, (value) => {
        if (!value) return true
        return /^\d{4}-\d{2}-\d{2}$/.test(value)
      })
      .test('not-future', ERROR_MESSAGES.DATE_OF_BIRTH_FUTURE, (value) => {
        if (!value) return true
        return new Date(value) <= new Date()
      }),
    [FORM_FIELD.EMAIL]: yup.string().label(FORM_LABEL[FORM_FIELD.EMAIL]).email().required(),
    [FORM_FIELD.HOUSE_HOLD]: yup.string().label(FORM_LABEL[FORM_FIELD.HOUSE_HOLD])
  })
  .required()
