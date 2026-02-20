import * as yup from 'yup'
import { Option } from '@/components/common/form/components/form-select'
import {
  SHARED_FORM_FIELD,
  SHARED_FORM_LABEL
} from '@/components/common/form/shared-form-fields/consts'

export const CLONE_ASSIGNMENT_SCHEMA = yup.object().shape({
  [SHARED_FORM_FIELD.CLASS]: yup
    .mixed<Option>()
    .required()
    .label(SHARED_FORM_LABEL[SHARED_FORM_FIELD.CLASS]),
  [SHARED_FORM_FIELD.CLASS_TOPIC]: yup
    .mixed<Option>()
    .required()
    .label(SHARED_FORM_LABEL[SHARED_FORM_FIELD.CLASS_TOPIC])
})
