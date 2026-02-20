import * as yup from 'yup'
import { PUBLICATION_DIALOG_SCHEMA } from './schemas'

export type PublicationDialogFormData = yup.InferType<typeof PUBLICATION_DIALOG_SCHEMA>
