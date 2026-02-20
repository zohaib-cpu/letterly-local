import * as yup from 'yup'
import { fileValidation } from '../../../../../../utils/validation/yup-schemas'
import { FORM_FIELD } from './consts'

export const UPDATE_ASSIGNMENT_FORM_SCHEMA = yup.object({
  [FORM_FIELD.ASSIGNMENT_DOCUMENTS]: fileValidation
})
