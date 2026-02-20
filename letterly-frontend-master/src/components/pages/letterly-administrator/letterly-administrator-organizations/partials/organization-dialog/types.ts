import * as yup from 'yup'
import { ORGANIZATION_SCHEMA } from './schemas'

export type OrganizationFormData = yup.InferType<typeof ORGANIZATION_SCHEMA>

export interface OrganizationDialogProps {
  isEdit: boolean
}
