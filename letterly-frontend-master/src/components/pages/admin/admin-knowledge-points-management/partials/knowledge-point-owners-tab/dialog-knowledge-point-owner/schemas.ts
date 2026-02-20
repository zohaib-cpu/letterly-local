import * as yup from 'yup'
import { FORM_FIELD, FORM_LABEL } from '../shared/consts'
import { Option } from '@/components/common/form/components/form-select'

export const KNOWLEDGE_POINT_OWNER_DIALOG_SCHEMA = yup.object().shape({
  [FORM_FIELD.ORDER]: yup
    .number()
    .transform((value) => (isNaN(value) ? undefined : value))
    .min(0)
    .label(FORM_LABEL[FORM_FIELD.ORDER]),

  [FORM_FIELD.KNOWLEDGE_POINT]: yup
    .mixed<Option>()
    .label(FORM_LABEL[FORM_FIELD.KNOWLEDGE_POINT])
    .required(),

  [FORM_FIELD.CLASSES]: yup
    .array()
    .of(yup.mixed<Option>())
    .nullable()
    .label(FORM_LABEL[FORM_FIELD.CLASSES]),

  [FORM_FIELD.LESSONS]: yup
    .array()
    .of(yup.mixed<Option>())
    .nullable()
    .label(FORM_LABEL[FORM_FIELD.LESSONS]),

  [FORM_FIELD.ASSIGNMENTS]: yup
    .array()
    .of(yup.mixed<Option>())
    .nullable()
    .label(FORM_LABEL[FORM_FIELD.ASSIGNMENTS])
})
