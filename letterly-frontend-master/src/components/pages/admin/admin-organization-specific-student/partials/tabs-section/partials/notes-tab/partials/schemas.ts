import * as yup from 'yup'
import { FORM_FIELD, FORM_LABEL } from './consts'

export const NOTE_SCHEMA = yup.object().shape({
  [FORM_FIELD.TITLE]: yup.string().label(FORM_LABEL[FORM_FIELD.TITLE]).required().min(2).max(100),

  [FORM_FIELD.CONTENT]: yup
    .string()
    .label(FORM_LABEL[FORM_FIELD.CONTENT])
    .required()
    .min(2)
    .max(1000)
})
