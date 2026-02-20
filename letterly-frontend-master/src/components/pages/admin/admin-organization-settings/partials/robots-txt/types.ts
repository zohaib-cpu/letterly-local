import * as yup from 'yup'
import { ROBOTS_TXT_ORGANIZATION_SCHEMA } from './schemas'

export type RobotsTxOrganizationFormData = yup.InferType<typeof ROBOTS_TXT_ORGANIZATION_SCHEMA>
