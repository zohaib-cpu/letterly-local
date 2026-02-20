import { EditorConfig } from '@/components/common/editor/types'

export const STUDENT_ESSAY_EDITOR_CONFIG: EditorConfig = {
  features: {
    fileImport: {
      enabled: true
    },
    formatting: {
      enabled: true,
      options: {
        allowedFormats: ['bold', 'italic', 'underline']
      }
    },
    textColor: {
      enabled: false
    }
  }
}
