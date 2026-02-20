import { DocumentDto } from '@/services/LetterlyApi'
import { DOCUMENT_ACCESS_PERMISSION } from '@/data/document-permission-type'

export interface FileWithPreview {
  file?: File & { documentId?: number; isDownloadable?: boolean }
  url?: string
  name: string
}

export interface InternalState {
  newFiles: FileWithPreview[]
  initialFiles: DocumentDto[]
  filesToRemove: number[]
}

export interface FormValue {
  filesToUpload: (File & { documentId?: number; isDownloadable?: boolean })[]
  filesToRemove: number[]
  initialFiles?: number[]
}

export interface UseFormFileUploadProps {
  multiple?: boolean
  maxFiles?: number
  initialFiles?: DocumentDto[]
  onChange: (value: FormValue) => void
  initialNewFiles?: File[]
  initialFilesToRemove?: number[]
  permissionType?: DOCUMENT_ACCESS_PERMISSION
}

export interface ImageUploadProps {
  name: string
  accept?: Record<string, string[]>
  multiple?: boolean
  maxFiles?: number
  initialFiles?: DocumentDto[]
  className?: string
}
