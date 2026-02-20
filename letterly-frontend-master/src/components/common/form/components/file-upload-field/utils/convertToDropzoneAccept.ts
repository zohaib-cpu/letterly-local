import { Accept } from 'react-dropzone'
import { MIME_TYPE_MAP } from '../consts'

export const convertToDropzoneAccept = (extensions: string[]): Accept => {
  if (!extensions.length) return {}

  return extensions.reduce((acc: Accept, ext) => {
    const mimeType = Object.entries(MIME_TYPE_MAP).find(([_, exts]) =>
      exts.includes(`.${ext.toLowerCase()}`)
    )?.[0]

    if (mimeType) {
      const existingExtensions = acc[mimeType] || []
      acc[mimeType] = [...existingExtensions, `.${ext.toLowerCase()}`]
    }

    return acc
  }, {} as Accept)
}
