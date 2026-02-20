import { ALLOWED_DOCUMENT_TYPES, ALLOWED_IMAGE_TYPES } from './consts'
import * as yup from 'yup'
import { LESSON_DIALOG_SCHEMA } from './schemas'

export type AllowedImageType = (typeof ALLOWED_IMAGE_TYPES)[keyof typeof ALLOWED_IMAGE_TYPES]
export type AllowedDocumentType =
  (typeof ALLOWED_DOCUMENT_TYPES)[keyof typeof ALLOWED_DOCUMENT_TYPES]

export type LessonDialogFormData = yup.InferType<typeof LESSON_DIALOG_SCHEMA>

export interface LessonDialogProps {
  currentClassId: number
  isEdit: boolean
  isUnit?: boolean
}
