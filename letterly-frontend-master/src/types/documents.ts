export interface DocumentResponse {
  blob: Blob
  headers: Headers
  documentUrl?: string
  filename?: string
}

export interface DocumentError {
  message: string
  status?: number
  response?: {
    data?: {
      message?: string
      error?: string
    }
  }
}

export type DocumentVariables = [organization: string, documentUrl: string, filename: string]

export type DocumentViewResponse = DocumentResponse & {
  documentUrl: string
}

export type DocumentViewError = DocumentError

export type DocumentDownloadResponse = DocumentResponse & {
  documentUrl: string
  filename: string
}

export type DocumentDownloadError = DocumentError
