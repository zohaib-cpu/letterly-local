import * as yup from 'yup'
import { FORM_FIELD, FORM_LABEL } from './consts'

export const ROBOTS_TXT_ORGANIZATION_SCHEMA = yup.object({
  [FORM_FIELD.ROBOTS_TXT]: yup.string().label(FORM_LABEL[FORM_FIELD.ROBOTS_TXT]).max(50000)
})
