import * as yup from 'yup'
import { COLOR_ORGANIZATION_SCHEMA } from './schemas'

export type ColorsOrganizationFormData = yup.InferType<typeof COLOR_ORGANIZATION_SCHEMA>
