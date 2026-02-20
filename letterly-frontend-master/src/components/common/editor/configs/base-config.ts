import { EditorConfig } from '../types'

export const BASE_CONFIG: EditorConfig = {
  features: {
    fileImport: {
      enabled: false
    },
    formatting: {
      enabled: true,
      options: {
        allowedFormats: [
          'bold',
          'italic',
          'underline',
          'strikethrough',
          'superscript',
          'subscript',
          'code',
          'highlight'
        ]
      }
    },
    headings: {
      enabled: true,
      options: {
        maxLevel: 6
      }
    },
    fontStyles: {
      enabled: true
    },
    fontSize: {
      enabled: true
    },
    undo: {
      enabled: true
    },
    textColor: {
      enabled: true
    },
    backgroundColor: {
      enabled: true
    },
    alignment: {
      enabled: true,
      options: {
        alignments: ['left', 'center', 'right', 'justify']
      }
    },
    lists: {
      enabled: true,
      options: {
        types: ['bulleted-list', 'numbered-list']
      }
    },
    blockquote: {
      enabled: true
    },
    codeBlock: {
      enabled: true,
      options: {
        languages: ['javascript', 'typescript', 'python', 'java', 'html', 'css', 'sql', 'json']
      }
    },
    links: {
      enabled: true
    },
    lineSpacing: {
      enabled: true,
      options: {
        spacings: ['1.0', '1.15', '1.5', '2.0', '2.5', '3.0']
      }
    }
  }
}
