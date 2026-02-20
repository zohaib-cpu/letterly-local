import * as yup from 'yup'

import { Option } from '@/components/common/form/components/form-select'
import { FORM_FIELD } from '../../consts'

export const ADDRESS_FORM_SCHEMA = yup
  .object({
    [FORM_FIELD.SAME_AS_BILLING_ADDRESS]: yup.boolean(),
    [FORM_FIELD.STREET]: yup.string().required('Street address is required'),
    [FORM_FIELD.STATE_PROVINCE]: yup.mixed<Option>().required('State is required'),
    [FORM_FIELD.CITY]: yup.mixed<Option>().required('City is required'),
    [FORM_FIELD.COUNTRY]: yup.mixed<Option>().required('Country is required'),
    [FORM_FIELD.POSTAL_CODE]: yup.mixed<Option>().required('Postal code is required')
  })
  .required()
