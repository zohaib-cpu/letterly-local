import { FORM_FIELD, FORM_LABEL } from './consts'
import * as yup from 'yup'

export const CREDENTIALS_FORM_SCHEMA = yup
  .object({
    [FORM_FIELD.USER_EMAIL]: yup.string().label(FORM_LABEL[FORM_FIELD.USER_EMAIL]).required(),
    [FORM_FIELD.USER_PASSWORD]: yup.string().label(FORM_LABEL[FORM_FIELD.USER_PASSWORD]).required()
  })
  .required()

export const ACCESS_CODE_SCHEMA = yup.object({
  [FORM_FIELD.USER_ACCESS_CODE]: yup
    .string()
    .label(FORM_LABEL[FORM_FIELD.USER_ACCESS_CODE])
    .required()
})
