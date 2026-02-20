import * as yup from 'yup'
import { createPasswordSchema } from '@/utils/validation/yup-schemas'
import {
  SHARED_FORM_FIELD,
  SHARED_FORM_LABEL
} from '@/components/common/form/shared-form-fields/consts'

export const NEW_PASSWORD_FORM_SCHEMA = yup
  .object({
    [SHARED_FORM_FIELD.TEMPORARY_PASSWORD]: yup
      .string()
      .label(SHARED_FORM_LABEL[SHARED_FORM_FIELD.TEMPORARY_PASSWORD])
      .required(),
    [SHARED_FORM_FIELD.NEW_PASSWORD]: createPasswordSchema(undefined, true),
    [SHARED_FORM_FIELD.CONFIRM_PASSWORD]: createPasswordSchema(SHARED_FORM_FIELD.NEW_PASSWORD, true)
  })
  .required()
