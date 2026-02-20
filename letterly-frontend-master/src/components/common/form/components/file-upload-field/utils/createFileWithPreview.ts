import { FileWithPreview } from '../types'

export const createFileWithPreview = (file: File): FileWithPreview => {
  return {
    name: file.name,
    url: URL.createObjectURL(file),
    file: file
  }
}
