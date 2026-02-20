import * as yup from 'yup'
import { PASSWORD_EXPIRED_SCHEMA } from '@/components/common/dialogs/dialog-password-expired/schemas'

export type PasswordExpiredFormData = yup.InferType<typeof PASSWORD_EXPIRED_SCHEMA>
