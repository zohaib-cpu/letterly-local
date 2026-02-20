import * as yup from 'yup'
import { FORM_FIELD, FORM_LABEL } from './consts'

export const USER_FORM_SCHEMA = yup.object().shape({
  [FORM_FIELD.ACCESS_CODE]: yup
    .string()
    .label(FORM_LABEL[FORM_FIELD.ACCESS_CODE])
    .min(6)
    .max(25)
    .required()
})
