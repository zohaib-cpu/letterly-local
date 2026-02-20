import * as yup from 'yup'
import { FORM_FIELD, FORM_LABEL } from './consts'
import { Option } from '@/components/common/form/components/form-select'

export const PROMO_CODE_SCHEMA = yup.object().shape({
  [FORM_FIELD.ACTIVE]: yup.boolean().label(FORM_LABEL[FORM_FIELD.ACTIVE]).required(),
  [FORM_FIELD.DISCOUNT_PERCENTAGE]: yup
    .number()
    .transform((value) => (isNaN(value) ? undefined : value))
    .min(0)
    .max(100)
    .nullable()
    .label(FORM_LABEL[FORM_FIELD.DISCOUNT_PERCENTAGE]),
  [FORM_FIELD.DISCOUNT_VALUE]: yup
    .number()
    .transform((value) => (isNaN(value) ? undefined : value))
    .positive()
    .nullable()
    .label(FORM_LABEL[FORM_FIELD.DISCOUNT_VALUE]),
  [FORM_FIELD.COURSE]: yup.mixed<Option>().nullable().label(FORM_LABEL[FORM_FIELD.COURSE]),
  [FORM_FIELD.PROMO_CODE]: yup.string().required().label(FORM_LABEL[FORM_FIELD.PROMO_CODE]),
  [FORM_FIELD.VALID_START_DATE]: yup.date().label(FORM_LABEL[FORM_FIELD.VALID_START_DATE]),
  [FORM_FIELD.VALID_END_DATE]: yup.date().label(FORM_LABEL[FORM_FIELD.VALID_END_DATE])
})
