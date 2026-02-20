import * as yup from 'yup'
import { ASSETS_ORGANIZATION_SCHEMA } from './schemas'

export type AssetsOrganizationFormData = yup.InferType<typeof ASSETS_ORGANIZATION_SCHEMA>
