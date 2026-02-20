import * as yup from 'yup'
import { FORM_FIELD, ERROR_MESSAGES, FILE_CONSTRAINTS } from './consts'
import { DocumentTagTypeDto } from '@/services/LetterlyApi'
import { Option } from '@/components/common/form/components/form-select'

const isFile = (value: any): value is File => value instanceof File

interface ImageUploadField {
  filesToUpload: (File | undefined)[]
  filesToRemove: number[]
  initialFiles: number[]
}

type ImageValidationType = string | ImageUploadField | null

const createImageFileValidation = (isRequired: boolean) => {
  return yup
    .mixed()
    .nullable()
    .test('is-valid-shape', 'Must be either a string or valid file object structure', (value) => {
      if (!isRequired && !value) return true

      return (
        yup.string().isValidSync(value) ||
        yup
          .object()
          .shape({
            filesToUpload: yup
              .array()
              .of(
                yup
                  .mixed<File>()
                  .test('is-file', ERROR_MESSAGES.INVALID_IMAGE_FORMAT, (value) => {
                    if (!value) return true
                    return isFile(value)
                  })
                  .test('file-size', ERROR_MESSAGES.IMAGE_TOO_LARGE, (value) => {
                    if (!isFile(value)) return true
                    return value.size <= FILE_CONSTRAINTS.MAX_IMAGE_SIZE
                  })
                  .test('file-type', ERROR_MESSAGES.INVALID_IMAGE_FORMAT, (value) => {
                    if (!isFile(value)) return true
                    return value.type.startsWith('image/')
                  })
              )
              .required(ERROR_MESSAGES.FILES_ARRAY_REQUIRED)
              .default([]),
            filesToRemove: yup
              .array()
              .of(yup.number().required())
              .required(ERROR_MESSAGES.FILES_TO_REMOVE_REQUIRED)
              .default([]),
            initialFiles: yup.array().of(yup.number().required()).default([])
          })
          .test(
            'has-files',
            'At least one file is required',
            function (value: ImageUploadField): boolean {
              if (!isRequired) return true
              if (!value) return false

              const validUploadedFiles = (value.filesToUpload || []).filter(
                (file): file is File => isFile(file) && file instanceof File
              )

              const validInitialFiles = (value.initialFiles || []).filter(
                (id): id is number => typeof id === 'number' && !isNaN(id)
              )

              const validFilesToRemove = (value.filesToRemove || []).filter(
                (id): id is number => typeof id === 'number' && !isNaN(id)
              )

              const remainingInitialFiles = validInitialFiles.filter(
                (id) => !validFilesToRemove.includes(id)
              ).length

              const hasValidFiles = validUploadedFiles.length > 0 || remainingInitialFiles > 0

              return hasValidFiles
            }
          )
          .isValidSync(value)
      )
    }) as yup.MixedSchema<ImageValidationType>
}

const metaDataValueValidation = (fieldConfig: DocumentTagTypeDto) => {
  const baseSchema = (schema: any) =>
    fieldConfig.isRequired ? schema.required('This field is required') : schema.nullable()

  if (fieldConfig.keywordValue !== null) {
    return yup.mixed().nullable()
  }

  switch (fieldConfig.fieldType?.fieldType) {
    case 'Image Upload': {
      const imageValidation = createImageFileValidation(fieldConfig.isRequired)
      return fieldConfig.isRequired
        ? imageValidation.required('This field is required')
        : imageValidation.nullable().optional()
    }

    case 'Switch':
      return baseSchema(yup.boolean())

    case 'Input Text':
      return baseSchema(
        fieldConfig.attributeDataType?.code === 'INTEGER' ? yup.number() : yup.string()
      )

    default:
      return yup.mixed().nullable()
  }
}

export const PUBLICATION_DIALOG_SCHEMA = yup.object().shape({
  [FORM_FIELD.PUBLICATION_TAGS]: yup.array().of(
    yup.object().shape({
      documentTagTypeId: yup.number().required(),
      metaDataValue: yup
        .mixed()
        .nullable()
        .test('field-type-validation', 'Invalid value for field type', function (value) {
          const { parent } = this
          const tagConfig = this?.options?.context?.documentTags?.find(
            (tag: DocumentTagTypeDto) => Number(tag.id) === parent.documentTagTypeId
          )

          if (!tagConfig) return true

          if (tagConfig.fieldType?.fieldType === 'Select') {
            const validation = tagConfig.isRequired
              ? yup.mixed<Option>().required('This field is required')
              : yup.mixed<Option>().nullable()

            try {
              validation.validateSync(value)
              return true
            } catch (err: any) {
              return this.createError({ message: err.message })
            }
          }

          try {
            metaDataValueValidation(tagConfig).validateSync(value)
            return true
          } catch (err: any) {
            return this.createError({ message: err.message })
          }
        })
    })
  ),
  [FORM_FIELD.ASSIGNMENT_TAGS]: yup.array().of(
    yup.object().shape({
      documentTagTypeId: yup.number().required(),
      metaDataValue: yup
        .mixed()
        .nullable()
        .test('field-type-validation', 'Invalid value for field type', function (value) {
          const { parent } = this
          const tagConfig = this?.options?.context?.documentTags?.find(
            (tag: DocumentTagTypeDto) => Number(tag.id) === parent.documentTagTypeId
          )

          if (!tagConfig) return true

          if (tagConfig.fieldType?.fieldType === 'Select') {
            const validation = tagConfig.isRequired
              ? yup.mixed<Option>().required('This field is required')
              : yup.mixed<Option>().nullable()

            try {
              validation.validateSync(value)
              return true
            } catch (err: any) {
              return this.createError({ message: err.message })
            }
          }

          try {
            metaDataValueValidation(tagConfig).validateSync(value)
            return true
          } catch (err: any) {
            return this.createError({ message: err.message })
          }
        })
    })
  )
})
