import * as yup from 'yup'
import { ERROR_MESSAGES, FILE_CONSTRAINTS, FORM_FIELD } from './consts'

export type AllowedImageType = (typeof FILE_CONSTRAINTS.ALLOWED_IMAGE_TYPES)[number]

interface AvatarFileUploadField {
  filesToUpload: File[]
}

const isFile = (value: any): value is File => {
  return value instanceof File
}

const isAllowedImageType = (type: string): type is AllowedImageType => {
  return FILE_CONSTRAINTS.ALLOWED_IMAGE_TYPES.includes(type as AllowedImageType)
}

export const UPLOAD_AVATAR_FORM_SCHEMA = yup.object().shape({
  [FORM_FIELD.AVATAR]: yup
    .object()
    .shape({
      filesToUpload: yup
        .array()
        .of(
          yup
            .mixed<File>()
            .required()
            .test('is-file', ERROR_MESSAGES.INVALID_IMAGE_FORMAT, (value) => {
              return isFile(value)
            })
            .test('file-size', ERROR_MESSAGES.IMAGE_TOO_LARGE, (value) => {
              return isFile(value) && value.size <= FILE_CONSTRAINTS.MAX_SIZE
            })
            .test('file-type', ERROR_MESSAGES.INVALID_IMAGE_FORMAT, (value) => {
              return isFile(value) && isAllowedImageType(value.type)
            })
        )
        .required(ERROR_MESSAGES.FILES_ARRAY_REQUIRED)
        .default([])
    })
    .required()
    .test('has-valid-avatar', ERROR_MESSAGES.IMAGE_REQUIRED, function (value: any): boolean {
      if (!value) return false

      const isValidValue = (v: any): v is AvatarFileUploadField => {
        return v && Array.isArray(v.filesToUpload)
      }

      if (!isValidValue(value)) return false

      const validUploadedFiles = value.filesToUpload.filter((file): file is File => isFile(file))

      // For avatar, we want exactly one file
      const hasValidFiles = validUploadedFiles.length === 1

      return hasValidFiles
    })
})
