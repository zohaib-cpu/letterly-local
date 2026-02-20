import * as yup from 'yup'
import { SHARED_FORM_FIELD } from '@/components/common/form/shared-form-fields/consts'
import { createPasswordSchema } from '@/utils/validation/yup-schemas'

export const CHANGE_PASSWORD_FORM_SCHEMA = yup
  .object({
    [SHARED_FORM_FIELD.NEW_PASSWORD]: createPasswordSchema(undefined, true),
    [SHARED_FORM_FIELD.CONFIRM_PASSWORD]: createPasswordSchema(SHARED_FORM_FIELD.NEW_PASSWORD, true)
  })
  .required()
