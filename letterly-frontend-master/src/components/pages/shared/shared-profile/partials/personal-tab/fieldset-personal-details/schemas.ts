import * as yup from 'yup'
import {
  createPasswordSchema,
  phoneNumberSchema
} from '../../../../../../../utils/validation/yup-schemas'

import { FORM_FIELD, FORM_LABEL } from '../../consts'
import { SHARED_FORM_FIELD } from '@/components/common/form/shared-form-fields/consts'

export const PERSONAL_DETAILS_FORM_SCHEMA = yup
  .object({
    [FORM_FIELD.FIRST_NAME]: yup.string().required('First name is required'),
    [FORM_FIELD.LAST_NAME]: yup.string().required('Last name is required'),
    [SHARED_FORM_FIELD.PHONE_NUMBER]: phoneNumberSchema,
    [FORM_FIELD.DATE_OF_BIRTH]: yup
      .mixed()
      .label(FORM_LABEL[FORM_FIELD.DATE_OF_BIRTH])
      .nullable()
      .transform((_, originalValue) => {
        if (!originalValue) return undefined
        return originalValue instanceof Date ? originalValue : new Date(originalValue)
      })
      .test('is-date', 'Invalid date format', (value) => {
        if (!value) return true
        return value instanceof Date && !isNaN(value.getTime())
      })
      .test('is-not-future', 'Date of birth cannot be in the future', (value) => {
        if (!value) return true
        return value <= new Date()
      }),
    [FORM_FIELD.EMAIL]: yup.string().email('Invalid email').required('Email is required'),
    [SHARED_FORM_FIELD.OLD_PASSWORD]: yup
      .string()
      .when([SHARED_FORM_FIELD.NEW_PASSWORD, SHARED_FORM_FIELD.CONFIRM_PASSWORD], {
        is: (newPassword: string, confirmPassword: string) => newPassword || confirmPassword,
        then: (schema) => schema.required('Old password is required when changing password'),
        otherwise: (schema) => schema
      }),
    [SHARED_FORM_FIELD.NEW_PASSWORD]: createPasswordSchema(undefined),
    [SHARED_FORM_FIELD.CONFIRM_PASSWORD]: createPasswordSchema(SHARED_FORM_FIELD.NEW_PASSWORD)
  })
  .required()
