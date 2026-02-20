import * as yup from 'yup'
import { AllowedFileType, FILE_TYPE_GROUPS, generatePasswordRequirements } from './consts'
import { DOCUMENT_ACCESS_PERMISSION } from '@/data/document-permission-type'
import { isValidPhoneNumber } from 'react-phone-number-input'

// Phone Validation
export const phoneNumberSchema = yup
  .string()
  .test('phone-number-validation', 'Invalid phone number', (value) => {
    if (!value || value.trim() === '') {
      return true
    }

    // Check if number starts with +48, then it must have exactly 9 more digits
    if (value.startsWith('+48')) {
      const digitsAfterCode = value.substring(3).replace(/\D/g, '')
      if (digitsAfterCode.length !== 9) {
        return false
      }
    }

    return isValidPhoneNumber(value)
  })

// Password validation
export const createPasswordSchema = (matchField?: string, requiredPassword?: boolean) =>
  yup
    .string()
    .test({
      name: 'password-requirements',
      message: 'Invalid password',
      test(value, context) {
        if (!value && !requiredPassword) return true

        const policy = context.options.context?.passwordPolicy
        if (!policy) return true

        const requirements = generatePasswordRequirements(policy)
        const failedRequirement = requirements.find(
          (req) => req.id !== 'match' && !req.regex.test(value || '')
        )

        if (failedRequirement) {
          return this.createError({
            message: failedRequirement.message
          })
        }

        if (matchField && value !== context.parent[matchField]) {
          return this.createError({
            message: 'Passwords must match'
          })
        }

        return true
      }
    })
    .when('$requiredPassword', {
      is: true,
      then: (schema) => schema.required('Password is required')
    })

// File validation

const isFile = (value: any): value is File => {
  return value instanceof File
}

const createFileTypeValidator = (allowedTypes: AllowedFileType[]) => {
  return (type: string): type is AllowedFileType => {
    return allowedTypes.includes(type as AllowedFileType)
  }
}

const createFileValidation = (allowedTypes: AllowedFileType[]) => {
  const isAllowedType = createFileTypeValidator(allowedTypes)

  return yup
    .object()
    .shape({
      filesToUpload: yup
        .array()
        .of(
          yup
            .mixed<
              File & {
                documentId?: string | number
                permissionType?:
                  | DOCUMENT_ACCESS_PERMISSION.COACH
                  | DOCUMENT_ACCESS_PERMISSION.STUDENT
                isDownloadable?: boolean
              }
            >()
            .required()
            .test('is-file', 'Invalid file format', isFile)
            .test('file-type', 'Invalid file format', (value) => {
              return isFile(value) && isAllowedType(value.type)
            })
        )
        .required()
        .default([]),
      filesToRemove: yup.array().of(yup.number().required()).required().default([]),
      initialFiles: yup.array().of(yup.number().required()).default([])
    })
    .nullable()
    .optional()
}

export const imageValidation = createFileValidation(FILE_TYPE_GROUPS.IMAGES)
export const fileValidation = createFileValidation(FILE_TYPE_GROUPS.FILES)

// Single Image Asset validation with max file limit of 1
export const createSingleImageAssetSchema = (
  isRequired = false,
  allowedTypes: AllowedFileType[] = FILE_TYPE_GROUPS.IMAGES,
  errorMessages = {
    INVALID_FORMAT: 'Invalid image format',
    FILE_TOO_LARGE: 'File is too large',
    TOO_MANY_FILES: 'Only one file is allowed',
    REQUIRED_FILE: 'File is required'
  },
  maxFileSize = 5 * 1024 * 1024 // 5MB default
) => {
  const isAllowedType = createFileTypeValidator(allowedTypes)
  const required = isRequired

  return yup
    .object()
    .shape({
      filesToUpload: yup
        .array()
        .of(
          yup
            .mixed<File>()
            .test('is-file', errorMessages.INVALID_FORMAT, (value) => {
              if (!value) return true // Allow empty/null values
              return isFile(value)
            })
            .test('file-size', errorMessages.FILE_TOO_LARGE, (value) => {
              if (!value) return true // Allow empty/null values
              return isFile(value) && value.size <= maxFileSize
            })
            .test('file-type', errorMessages.INVALID_FORMAT, (value) => {
              if (!value) return true // Allow empty/null values
              return isFile(value) && isAllowedType(value.type)
            })
        )
        .default([]),
      filesToRemove: yup.array().of(yup.number().required()).required().default([]),
      initialFiles: yup.array().of(yup.number().required()).default([])
    })
    .test('single-image-asset-validation', errorMessages.TOO_MANY_FILES, function (value) {
      if (!value) return true

      const initialIds = Array.isArray(value.initialFiles) ? value.initialFiles : []
      const removeIds = Array.isArray(value.filesToRemove) ? value.filesToRemove : []
      const uploadFiles = Array.isArray(value.filesToUpload)
        ? value.filesToUpload.filter(isFile)
        : []

      // Calculate remaining files
      const remainingInitialFiles = initialIds.filter((id) => !removeIds.includes(id))
      const totalEffectiveFiles = remainingInitialFiles.length + uploadFiles.length

      // Check against requirement
      return required ? totalEffectiveFiles === 1 : totalEffectiveFiles <= 1
    })
}
