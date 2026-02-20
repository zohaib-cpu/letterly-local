import * as yup from 'yup'
import { FORM_FIELD, FORM_LABEL } from './consts'
import { Option } from '@/components/common/form/components/form-select'

export const PROGRAM_SCHEMA = yup.object().shape({
  [FORM_FIELD.SUBSCRIPTION]: yup.boolean().label(FORM_LABEL[FORM_FIELD.SUBSCRIPTION]).required(),
  // Language field is hidden - automatically set to English in submit handler
  [FORM_FIELD.LANGUAGE]: yup
    .mixed<Option>()
    .nullable()
    .optional()
    .label(FORM_LABEL[FORM_FIELD.LANGUAGE]),
  [FORM_FIELD.PROGRAM_NAME]: yup.string().required().label(FORM_LABEL[FORM_FIELD.PROGRAM_NAME]),
  // Subscription date fields are hidden - not mandatory
  [FORM_FIELD.SUBSCRIPTION_FROM]: yup
    .date()
    .nullable()
    .optional()
    .label(FORM_LABEL[FORM_FIELD.SUBSCRIPTION_FROM]),
  [FORM_FIELD.SUBSCRIPTION_TO]: yup
    .date()
    .nullable()
    .optional()
    .label(FORM_LABEL[FORM_FIELD.SUBSCRIPTION_TO]),
  [FORM_FIELD.ORDER]: yup
    .number()
    .transform((value) => (isNaN(value) ? undefined : value))
    .min(0)
    .label(FORM_LABEL[FORM_FIELD.ORDER]),
  // Cost USD field is hidden - automatically set to 0 in submit handler
  [FORM_FIELD.COST_USD]: yup
    .number()
    .transform((value) => (isNaN(value) ? undefined : value))
    .min(0)
    .nullable()
    .optional()
    .label(FORM_LABEL[FORM_FIELD.COST_USD])
})
