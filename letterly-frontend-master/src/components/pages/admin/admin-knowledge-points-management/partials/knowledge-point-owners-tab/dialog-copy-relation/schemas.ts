import * as yup from 'yup'
import { FORM_FIELD, FORM_LABEL } from '../shared/consts'
import { Option } from '@/components/common/form/components/form-select'

export const COPY_RELATION_DIALOG_SCHEMA = yup.object().shape({
  [FORM_FIELD.FROM_CLASS]: yup.mixed<Option>().nullable().label(FORM_LABEL[FORM_FIELD.FROM_CLASS]),

  [FORM_FIELD.FROM_LESSON]: yup
    .mixed<Option>()
    .nullable()
    .label(FORM_LABEL[FORM_FIELD.FROM_LESSON]),

  [FORM_FIELD.FROM_ASSIGNMENT]: yup
    .mixed<Option>()
    .nullable()
    .label(FORM_LABEL[FORM_FIELD.FROM_ASSIGNMENT]),

  [FORM_FIELD.CLASSES]: yup
    .array()
    .of(yup.mixed<Option>())
    .nullable()
    .label(FORM_LABEL[FORM_FIELD.CLASSES]),

  [FORM_FIELD.LESSONS]: yup
    .array()
    .of(yup.mixed<Option>())
    .nullable()
    .label(FORM_LABEL[FORM_FIELD.LESSONS]),

  [FORM_FIELD.ASSIGNMENTS]: yup
    .array()
    .of(yup.mixed<Option>())
    .nullable()
    .label(FORM_LABEL[FORM_FIELD.ASSIGNMENTS])
})
