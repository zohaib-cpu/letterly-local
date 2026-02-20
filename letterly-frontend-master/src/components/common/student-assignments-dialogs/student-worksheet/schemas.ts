import * as yup from 'yup'
import { FORM_FIELD, ERROR_MESSAGES, FILE_CONSTRAINTS, AllowedFileType } from './consts'

const isFile = (value: any): value is File => {
  return value instanceof File
}

interface StudentWorksheetFileUploadField {
  filesToUpload: (File | undefined)[]
  filesToRemove: number[]
  initialFiles?: number[]
}

export const STUDENT_WORKSHEET_FORM_SCHEMA = yup.object().shape({
  [FORM_FIELD.STUDENT_WORKSHEET]: yup
    .object()
    .shape({
      filesToUpload: yup
        .array()
        .of(
          yup
            .mixed<File>()
            .test('is-file', ERROR_MESSAGES.FILE_REQUIRED, (value) => {
              if (!value) return true
              return isFile(value)
            })
            .test('file-size', ERROR_MESSAGES.FILE_TOO_LARGE, (value) => {
              if (!isFile(value)) return true
              return value.size <= FILE_CONSTRAINTS.MAX_SIZE
            })
            .test('file-type', ERROR_MESSAGES.FILE_TYPE_INVALID, (value) => {
              if (!isFile(value)) return true
              return FILE_CONSTRAINTS.ALLOWED_TYPES.includes(value.type as AllowedFileType)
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
    .required()
    .test(
      'has-files',
      ERROR_MESSAGES.AT_LEAST_ONE_FILE,
      function (value: StudentWorksheetFileUploadField): boolean {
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
})
