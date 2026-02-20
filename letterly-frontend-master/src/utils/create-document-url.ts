export const createDocumentUrl = (organization: string, documentId: number) => {
  if (!documentId) {
    return undefined
  }

  return `/api/${organization}/documents/direct/${documentId}`
}
