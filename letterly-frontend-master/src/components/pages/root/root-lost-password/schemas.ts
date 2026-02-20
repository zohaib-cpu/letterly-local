import * as yup from 'yup'
import { FORM_FIELD, FORM_LABEL } from './consts'

export const LOST_PASSWORD_FORM_SCHEMA = yup
  .object({
    [FORM_FIELD.USER_EMAIL]: yup
      .string()
      .label(FORM_LABEL[FORM_FIELD.USER_EMAIL])
      .email()
      .required()
  })
  .required()
