import * as yup from 'yup'
import { API_KEYS_ORGANIZATION_SCHEMA } from './schemas'

export type ApiKeysOrganizationFormData = yup.InferType<typeof API_KEYS_ORGANIZATION_SCHEMA>
