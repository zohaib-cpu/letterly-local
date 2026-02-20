import * as yup from 'yup'
import { FORM_FIELD, FORM_LABEL } from './consts'
import { Option } from '@/components/common/form/components/form-select'

export const KNOWLEDGE_POINT_DIALOG_SCHEMA = yup.object().shape({
  [FORM_FIELD.NAME]: yup.string().required().min(3).max(100).label(FORM_LABEL[FORM_FIELD.NAME]),

  [FORM_FIELD.ORDER]: yup
    .number()
    .transform((value) => (isNaN(value) ? undefined : value))
    .min(0)
    .label(FORM_LABEL[FORM_FIELD.ORDER]),

  [FORM_FIELD.CLASSIFICATION]: yup
    .mixed<Option>()
    .label(FORM_LABEL[FORM_FIELD.CLASSIFICATION])
    .required()
})
