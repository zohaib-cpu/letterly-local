import * as yup from 'yup'
import { FORM_FIELD, FORM_LABEL } from './consts'
import { Option } from '@/components/common/form/components/form-select'

export const COURSE_SCHEMA = yup.object().shape({
  // Subscription field is hidden - automatically inherits from program in submit handler
  [FORM_FIELD.SUBSCRIPTION]: yup.boolean().optional().label(FORM_LABEL[FORM_FIELD.SUBSCRIPTION]),
  [FORM_FIELD.ACTIVE]: yup.boolean().label(FORM_LABEL[FORM_FIELD.ACTIVE]).required(),
  [FORM_FIELD.PURCHASABLE]: yup.boolean().label(FORM_LABEL[FORM_FIELD.PURCHASABLE]).required(),
  // Language field is hidden - automatically set to English in submit handler
  [FORM_FIELD.LANGUAGE]: yup
    .mixed<Option>()
    .nullable()
    .optional()
    .label(FORM_LABEL[FORM_FIELD.LANGUAGE]),
  [FORM_FIELD.PROGRAM]: yup.mixed<Option>().required().label(FORM_LABEL[FORM_FIELD.PROGRAM]),
  [FORM_FIELD.CLASS_IDS]: yup
    .array()
    .of(yup.mixed<Option>())
    .nullable()
    .label(FORM_LABEL[FORM_FIELD.CLASS_IDS]),
  [FORM_FIELD.COURSE_NAME]: yup.string().required().label(FORM_LABEL[FORM_FIELD.COURSE_NAME]),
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
  // Cost USD field is conditionally shown (only for bootcamp programs, labeled as "Bootcamp Price")
  [FORM_FIELD.COST_USD]: yup
    .number()
    .transform((value) => (isNaN(value) ? undefined : value))
    .min(0)
    .nullable()
    .optional()
    .label(FORM_LABEL[FORM_FIELD.COST_USD])
})
