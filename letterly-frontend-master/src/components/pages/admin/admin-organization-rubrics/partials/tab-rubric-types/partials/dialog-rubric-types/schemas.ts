import * as yup from 'yup'
import {
  FORM_FIELD,
  FORM_LABEL
} from '@/components/pages/admin/admin-organization-rubrics/partials/tab-rubric-types/partials/dialog-rubric-types/consts'
import { Option } from '@/components/common/form/components/form-select'

export const RUBRIC_TYPE_SCHEMA = yup.object().shape({
  [FORM_FIELD.CODE]: yup.string().required().label(FORM_LABEL[FORM_FIELD.CODE]),
  [FORM_FIELD.RUBRIC_TYPE]: yup.string().required().label(FORM_LABEL[FORM_FIELD.RUBRIC_TYPE]),
  [FORM_FIELD.MAX_GRADE]: yup.number().required().label(FORM_LABEL[FORM_FIELD.MAX_GRADE]),
  [FORM_FIELD.TOTAL_GRADE]: yup.boolean(),
  [FORM_FIELD.RUBRIC_NAME_ID]: yup.mixed<Option>().required(),
  [FORM_FIELD.ORDER]: yup.number().required(),
  [FORM_FIELD.ID]: yup.string()
})
