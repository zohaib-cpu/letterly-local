import * as yup from 'yup'
import { Option } from '@/components/common/form/components/form-select'
import { FORM_FIELD, FORM_LABEL } from './consts'

export const ADMIN_ASSIGN_STUDENT_CLASS_COACH_SCHEMA = yup.object().shape({
  [FORM_FIELD.COACH]: yup.mixed<Option>().label(FORM_LABEL[FORM_FIELD.COACH]).required(),
  [FORM_FIELD.CLASS]: yup.mixed<Option>().label(FORM_LABEL[FORM_FIELD.CLASS]).required()
})
