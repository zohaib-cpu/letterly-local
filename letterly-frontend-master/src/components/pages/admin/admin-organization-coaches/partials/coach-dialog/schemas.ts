import * as yup from 'yup'
import { ERROR_MESSAGES, FORM_FIELD, FORM_LABEL } from './consts'
import { Option } from '@/components/common/form/components/form-select'
import { SHARED_FORM_FIELD } from '@/components/common/form/shared-form-fields/consts'
import { phoneNumberSchema } from '@/utils/validation/yup-schemas'

export const COACH_DIALOG_SCHEMA = yup.object().shape({
  [FORM_FIELD.FIRST_NAME]: yup.string().required().label(FORM_LABEL[FORM_FIELD.FIRST_NAME]),

  [FORM_FIELD.MIDDLE_NAME]: yup.string().label(FORM_LABEL[FORM_FIELD.MIDDLE_NAME]),

  [FORM_FIELD.LAST_NAME]: yup.string().required().label(FORM_LABEL[FORM_FIELD.LAST_NAME]),

  [FORM_FIELD.DATE_OF_BIRTH]: yup.date().required().label(FORM_LABEL[FORM_FIELD.DATE_OF_BIRTH]),

  [FORM_FIELD.EMAIL]: yup
    .string()
    .email(ERROR_MESSAGES.EMAIL_INVALID)
    .required()
    .label(FORM_LABEL[FORM_FIELD.EMAIL]),

  [SHARED_FORM_FIELD.PHONE_NUMBER]: phoneNumberSchema,

  [FORM_FIELD.ADDRESS_1]: yup.string().required().label(FORM_LABEL[FORM_FIELD.ADDRESS_1]),

  [FORM_FIELD.CITY]: yup.mixed<Option>().required().label(FORM_LABEL[FORM_FIELD.CITY]),

  [FORM_FIELD.COUNTRY]: yup.mixed<Option>().required().label(FORM_LABEL[FORM_FIELD.COUNTRY]),

  [FORM_FIELD.STATE_PROVINCE]: yup
    .mixed<Option>()
    .required()
    .label(FORM_LABEL[FORM_FIELD.STATE_PROVINCE]),

  [FORM_FIELD.POSTAL_CODE]: yup
    .mixed<Option>()
    .required()
    .label(FORM_LABEL[FORM_FIELD.POSTAL_CODE]),

  [FORM_FIELD.EDUCATIONAL_BACKGROUND]: yup
    .array()
    .of(
      yup.object({
        [FORM_FIELD.EDUCATIONAL_SCHOOL]: yup
          .string()
          .required()
          .label(FORM_LABEL[FORM_FIELD.EDUCATIONAL_SCHOOL]),

        [FORM_FIELD.EDUCATIONAL_GRADUATION_YEAR]: yup
          .number()
          .transform((value) => (isNaN(value) ? undefined : value))
          .required()
          .min(1900)
          .label(FORM_LABEL[FORM_FIELD.EDUCATIONAL_GRADUATION_YEAR])
      })
    )
    .default([])
})
