import { FileWithPreview } from '../types'

export const cleanupFileUrl = (file: FileWithPreview) => {
  if (file.url) {
    URL.revokeObjectURL(file.url)
  }
}
