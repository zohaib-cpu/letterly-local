import * as yup from 'yup'
import { BIO_FORM_SCHEMA } from './schemas'

export type BioFormData = yup.InferType<typeof BIO_FORM_SCHEMA>
