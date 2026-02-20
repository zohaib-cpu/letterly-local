import * as yup from 'yup'
import { Option } from '@/components/common/form/components/form-select'
import { FORM_FIELD, FORM_LABEL } from './consts'

export const ASSIGN_PARENT_SCHEMA = yup.object().shape({
  [FORM_FIELD.RELATIONSHIP]: yup
    .mixed<Option>()
    .label(FORM_LABEL[FORM_FIELD.RELATIONSHIP])
    .required(),
  [FORM_FIELD.PARENT]: yup.mixed<Option>().label(FORM_LABEL[FORM_FIELD.PARENT]).required()
})
