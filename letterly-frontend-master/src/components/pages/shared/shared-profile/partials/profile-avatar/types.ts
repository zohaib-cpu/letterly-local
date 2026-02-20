import * as yup from 'yup'
import { UPLOAD_AVATAR_FORM_SCHEMA } from './schemas'

export type UploadAvatarFormData = yup.InferType<typeof UPLOAD_AVATAR_FORM_SCHEMA>
