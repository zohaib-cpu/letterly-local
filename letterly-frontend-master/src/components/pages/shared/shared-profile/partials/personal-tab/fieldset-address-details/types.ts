import * as yup from 'yup'
import { ADDRESS_FORM_SCHEMA } from './schemas'

export type AddressFormData = yup.InferType<typeof ADDRESS_FORM_SCHEMA>
