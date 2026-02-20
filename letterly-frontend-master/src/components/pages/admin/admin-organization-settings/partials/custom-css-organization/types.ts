import * as yup from 'yup'
import { CUSTOM_CSS_SCHEMA } from './schemas'

export type CustomCSSOrganizationFormData = yup.InferType<typeof CUSTOM_CSS_SCHEMA>
