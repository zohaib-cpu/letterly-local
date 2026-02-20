import { DocumentResponse } from '@/types/documents'

const organization = {
  documentControllerView: async (
    organization: string,
    url: string,
    options?: { signal?: AbortSignal }
  ): Promise<DocumentResponse> => {
    const checkResponse = await fetch(
      `/api/${organization}/documents/view?${new URLSearchParams({ url })}`,
      {
        method: 'HEAD',
        signal: options?.signal
      }
    )

    if (!checkResponse.ok) {
      throw new Error('Failed to view document')
    }

    return {
      blob: new Blob([], { type: 'application/octet-stream' }),
      headers: checkResponse.headers,
      documentUrl: url
    }
  },

  documentControllerDownload: async (
    organization: string,
    url: string,
    filename: string,
    options?: { signal?: AbortSignal }
  ): Promise<DocumentResponse> => {
    const checkResponse = await fetch(
      `/api/${organization}/documents/download?${new URLSearchParams({ url, filename })}`,
      {
        method: 'HEAD',
        signal: options?.signal
      }
    )

    if (!checkResponse.ok) {
      throw new Error('Failed to download document')
    }

    return {
      blob: new Blob([], { type: 'application/octet-stream' }),
      headers: checkResponse.headers,
      documentUrl: url,
      filename: filename
    }
  },

  generateDocx: async (
    content: any,
    filename: string = 'document.docx',
    options?: { signal?: AbortSignal }
  ): Promise<DocumentResponse> => {
    const response = await fetch(`/api/${organization}/documents/generate-docx`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ content, filename }),
      signal: options?.signal
    })

    if (!response.ok) {
      throw new Error('Failed to generate document')
    }

    return {
      blob: await response.blob(),
      headers: response.headers
    }
  }
}

export const internalApi = {
  organization
}
