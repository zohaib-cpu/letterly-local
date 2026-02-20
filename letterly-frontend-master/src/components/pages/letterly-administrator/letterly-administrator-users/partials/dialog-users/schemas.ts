import * as yup from 'yup'
import { FORM_FIELD, FORM_LABEL } from './consts'
import { phoneNumberSchema } from '@/utils/validation/yup-schemas'
import { Option } from '@/components/common/form/components/form-select'
import { SHARED_FORM_FIELD } from '@/components/common/form/shared-form-fields/consts'

export const USER_FORM_SCHEMA = yup.object().shape({
  [FORM_FIELD.FIRST_NAME]: yup.string().label(FORM_LABEL[FORM_FIELD.FIRST_NAME]).required(),
  [FORM_FIELD.MIDDLE_NAME]: yup.string().label(FORM_LABEL[FORM_FIELD.MIDDLE_NAME]),
  [FORM_FIELD.LAST_NAME]: yup.string().label(FORM_LABEL[FORM_FIELD.LAST_NAME]).required(),
  [FORM_FIELD.EMAIL]: yup.string().label(FORM_LABEL[FORM_FIELD.EMAIL]).email().required(),
  [FORM_FIELD.USER_TYPE]: yup.mixed<Option>().label(FORM_LABEL[FORM_FIELD.USER_TYPE]).required(),
  [FORM_FIELD.DATE_OF_BIRTH]: yup.date().label(FORM_LABEL[FORM_FIELD.DATE_OF_BIRTH]).required(),
  [SHARED_FORM_FIELD.PHONE_NUMBER]: phoneNumberSchema,
  [FORM_FIELD.ORGANIZATION]: yup
    .mixed<Option<string>>()
    .label(FORM_LABEL[FORM_FIELD.ORGANIZATION])
    .required()
})
