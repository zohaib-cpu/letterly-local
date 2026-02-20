import * as yup from 'yup'
import { BIO_MAX_CHARS, FORM_FIELD, FORM_LABEL } from './consts'

export const STUDENT_BIO_FORM_SCHEMA = yup
  .object({
    [FORM_FIELD.BIO]: yup.string().label(FORM_LABEL[FORM_FIELD.BIO]).max(BIO_MAX_CHARS).required()
  })
  .required()
