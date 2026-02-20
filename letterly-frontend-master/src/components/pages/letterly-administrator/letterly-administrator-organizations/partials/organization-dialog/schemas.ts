import * as yup from 'yup'
import { Option } from '@/components/common/form/components/form-select'
import { phoneNumberSchema, createSingleImageAssetSchema } from '@/utils/validation/yup-schemas'
import { ERROR_MESSAGES, FILE_CONSTRAINTS, FORM_FIELD, FORM_LABEL } from './consts'
import { SHARED_FORM_FIELD } from '@/components/common/form/shared-form-fields/consts'

export const ORGANIZATION_SCHEMA = yup.object().shape({
  [FORM_FIELD.NAME]: yup.string().label(FORM_LABEL[FORM_FIELD.NAME]).required().min(3).max(100),
  [FORM_FIELD.SHORT_NAME]: yup
    .string()
    .label(FORM_LABEL[FORM_FIELD.SHORT_NAME])
    .required()
    .min(3)
    .max(100)
    .matches(/^[a-z0-9]+$/, ERROR_MESSAGES.NOT_ALPHANUMERIC),
  [FORM_FIELD.FRONTEND_URL]: yup.string().label(FORM_LABEL[FORM_FIELD.FRONTEND_URL]).url(),
  [FORM_FIELD.ORGANIZATION_CATEGORIES]: yup
    .mixed<Option>()
    .label(FORM_LABEL[FORM_FIELD.ORGANIZATION_CATEGORIES])
    .required(),
  [FORM_FIELD.ORGANIZATION_CLONE_ID]: yup
    .mixed<Option>()
    .label(FORM_LABEL[FORM_FIELD.ORGANIZATION_CLONE_ID])
    .nullable(),
  [FORM_FIELD.POINT_OF_CONTACT]: yup
    .string()
    .label(FORM_LABEL[FORM_FIELD.POINT_OF_CONTACT])
    .min(3)
    .max(100)
    .required(),
  [FORM_FIELD.POINT_OF_CONTACT_EMAIL]: yup
    .string()
    .label(FORM_LABEL[FORM_FIELD.POINT_OF_CONTACT_EMAIL])
    .email()
    .required(),
  // Point of contact phone number
  [SHARED_FORM_FIELD.PHONE_NUMBER]: phoneNumberSchema,
  [FORM_FIELD.LOGO]: createSingleImageAssetSchema(
    false,
    FILE_CONSTRAINTS.ALLOWED_IMAGE_TYPES,
    {
      INVALID_FORMAT: ERROR_MESSAGES.INVALID_IMAGE_FORMAT,
      FILE_TOO_LARGE: ERROR_MESSAGES.IMAGE_TOO_LARGE,
      TOO_MANY_FILES: ERROR_MESSAGES.ONLY_ONE_FILE_ALLOWED,
      REQUIRED_FILE: ERROR_MESSAGES.FILE_REQUIRED
    },
    FILE_CONSTRAINTS.MAX_IMAGE_SIZE
  ),

  [FORM_FIELD.MEETING_PORTAL]: yup.boolean().strict().label(FORM_LABEL[FORM_FIELD.MEETING_PORTAL]),
  [FORM_FIELD.ACTIVE]: yup.boolean().strict().label(FORM_LABEL[FORM_FIELD.ACTIVE]),
  [FORM_FIELD.TEMPLATE]: yup.boolean().strict().label(FORM_LABEL[FORM_FIELD.TEMPLATE]),
  [FORM_FIELD.NOTES]: yup.string().label(FORM_LABEL[FORM_FIELD.NOTES]),
  [FORM_FIELD.VIDEO_MAX_FILE_SIZE]: yup
    .number()
    .positive()
    .transform((value) => (isNaN(value) ? undefined : value))
    .label(FORM_LABEL[FORM_FIELD.VIDEO_MAX_FILE_SIZE]),
  [FORM_FIELD.DOCUMENT_MAX_FILE_SIZE]: yup
    .number()
    .positive()
    .transform((value) => (isNaN(value) ? undefined : value))
    .label(FORM_LABEL[FORM_FIELD.DOCUMENT_MAX_FILE_SIZE])
})
