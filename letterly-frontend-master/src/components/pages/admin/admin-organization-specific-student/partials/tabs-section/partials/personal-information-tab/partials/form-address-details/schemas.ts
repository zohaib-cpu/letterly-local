import * as yup from 'yup'
import { FORM_FIELD, FORM_LABEL } from './consts'
import { Option } from '@/components/common/form/components/form-select'

export const ADDRESS_FORM_SCHEMA = yup
  .object({
    [FORM_FIELD.SAME_AS_BILLING_ADDRESS]: yup.boolean().optional(),

    [FORM_FIELD.STREET]: yup
      .string()
      .label(FORM_LABEL[FORM_FIELD.STREET])
      .required()
      .min(2)
      .max(100),

    [FORM_FIELD.STATE_PROVINCE]: yup
      .mixed<Option>()
      .label(FORM_LABEL[FORM_FIELD.STATE_PROVINCE])
      .required(),

    [FORM_FIELD.CITY]: yup.mixed<Option>().label(FORM_LABEL[FORM_FIELD.CITY]).required(),

    [FORM_FIELD.COUNTRY]: yup.mixed<Option>().label(FORM_LABEL[FORM_FIELD.COUNTRY]).required(),

    [FORM_FIELD.POSTAL_CODE]: yup
      .mixed<Option>()
      .label(FORM_LABEL[FORM_FIELD.POSTAL_CODE])
      .required()
  })
  .required()
