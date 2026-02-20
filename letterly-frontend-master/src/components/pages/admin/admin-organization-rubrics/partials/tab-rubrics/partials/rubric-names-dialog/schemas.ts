import * as yup from 'yup'
import {
  FORM_FIELD,
  FORM_LABEL
} from '@/components/pages/admin/admin-organization-rubrics/partials/tab-rubrics/partials/rubric-names-dialog/consts'

export const RUBRIC_NAME_SCHEMA = yup.object().shape({
  [FORM_FIELD.RUBRIC_NAME]: yup.string().required().label(FORM_LABEL[FORM_FIELD.RUBRIC_NAME]),
  [FORM_FIELD.ID]: yup.number(),
  [FORM_FIELD.ORDER]: yup.number().required()
})
