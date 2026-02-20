import * as yup from 'yup'
import { FORM_FIELD, FORM_LABEL } from './consts'
import { Option } from '@/components/common/form/components/form-select'

export const DOCUMENT_TAG_DIALOG_SCHEMA = yup.object({
  [FORM_FIELD.TAG_NAME]: yup.string().label(FORM_LABEL[FORM_FIELD.TAG_NAME]).required(),

  [FORM_FIELD.VALUE_KEYWORD]: yup.mixed<Option>().nullable(),

  [FORM_FIELD.ATTRIBUTE_DATA_TYPE_ID]: yup
    .mixed<Option>()
    .label(FORM_LABEL[FORM_FIELD.ATTRIBUTE_DATA_TYPE_ID])
    .required(),

  [FORM_FIELD.FIELD_TYPE]: yup.mixed<Option>().label(FORM_LABEL[FORM_FIELD.FIELD_TYPE]).required(),

  [FORM_FIELD.TYPE_SCOPE]: yup.mixed<Option>().label(FORM_LABEL[FORM_FIELD.TYPE_SCOPE]).required(),

  [FORM_FIELD.REQUIRED]: yup.boolean().label(FORM_LABEL[FORM_FIELD.REQUIRED]).required(),

  [FORM_FIELD.ARRAY_VALUE]: yup.boolean().label(FORM_LABEL[FORM_FIELD.ARRAY_VALUE]).required(),

  [FORM_FIELD.VALUES]: yup
    .array()
    .of(
      yup.object({
        [FORM_FIELD.VALUE_ID]: yup.number().nullable().optional(),
        [FORM_FIELD.VALUE_LABEL]: yup.string().label(FORM_LABEL[FORM_FIELD.VALUE_LABEL]).required()
      })
    )
    .when(FORM_FIELD.ARRAY_VALUE, {
      is: true,
      then: (schema) => schema.min(1),
      otherwise: (schema) => schema.optional()
    })
})
