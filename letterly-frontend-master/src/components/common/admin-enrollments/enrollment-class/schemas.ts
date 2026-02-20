import * as yup from 'yup'
import { Option } from '@/components/common/form/components/form-select'
import { FORM_FIELD, FORM_LABEL } from './consts'

export const ADD_ENROLLMENT_CLASS_SCHEMA = yup.object().shape({
  [FORM_FIELD.CLASS]: yup.mixed<Option>().label(FORM_LABEL[FORM_FIELD.CLASS]).required()
})
