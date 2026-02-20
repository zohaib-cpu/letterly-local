import * as yup from 'yup'
import { FORM_FIELD, FORM_LABEL, BIO_DESCRIPTION_MAX_CHAR } from './consts'
import { createPasswordSchema, phoneNumberSchema } from '@/utils/validation/yup-schemas'
import { Option } from '@/components/common/form/components/form-select'
import { SHARED_FORM_FIELD } from '@/components/common/form/shared-form-fields/consts'

export const NEW_STUDENT_DIALOG_SCHEMA = yup.object().shape({
  [FORM_FIELD.FIRST_NAME]: yup.string().label(FORM_LABEL[FORM_FIELD.FIRST_NAME]).required(),
  [FORM_FIELD.MIDDLE_NAME]: yup
    .string()
    .label(FORM_LABEL[FORM_FIELD.MIDDLE_NAME])
    .transform((value) => (value?.trim() === '' ? undefined : value))
    .optional(),
  [FORM_FIELD.LAST_NAME]: yup.string().label(FORM_LABEL[FORM_FIELD.LAST_NAME]).required(),
  [FORM_FIELD.SUFFIX]: yup
    .string()
    .label(FORM_LABEL[FORM_FIELD.SUFFIX])
    .transform((value) => (value?.trim() === '' ? undefined : value))
    .optional(),
  [FORM_FIELD.BIRTH_DATE]: yup
    .date()
    .label(FORM_LABEL[FORM_FIELD.BIRTH_DATE])
    .max(new Date())
    .required(),
  [FORM_FIELD.EMAIL]: yup.string().label(FORM_LABEL[FORM_FIELD.EMAIL]).email().required(),
  [FORM_FIELD.RELATIONSHIP]: yup
    .mixed<Option>()
    .label(FORM_LABEL[FORM_FIELD.RELATIONSHIP])
    .required(),
  [FORM_FIELD.BIO_DESCRIPTION]: yup
    .string()
    .label(FORM_LABEL[FORM_FIELD.BIO_DESCRIPTION])
    .transform((value) => (value?.trim() === '' ? undefined : value))
    .optional()
    .max(BIO_DESCRIPTION_MAX_CHAR),
  [SHARED_FORM_FIELD.PHONE_NUMBER]: phoneNumberSchema,
  [SHARED_FORM_FIELD.NEW_PASSWORD]: createPasswordSchema(undefined, true),
  [SHARED_FORM_FIELD.CONFIRM_PASSWORD]: createPasswordSchema(SHARED_FORM_FIELD.NEW_PASSWORD, true),
  [SHARED_FORM_FIELD.SMS_NOTIFICATION_AGREEMENT]: yup
    .boolean()
    .when(SHARED_FORM_FIELD.PHONE_NUMBER, {
      is: (phoneNumber: string) => phoneNumber && phoneNumber.trim() !== '',
      then: (schema) => schema.oneOf([true], 'You must accept the sms notifications'),
      otherwise: (schema) => schema.oneOf([true, false])
    })
})
