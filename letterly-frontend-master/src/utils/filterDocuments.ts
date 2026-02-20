import { DocumentDto } from '@/services/LetterlyApi'

export const filterDocuments = (documents: DocumentDto[] | null | undefined) => {
  if (!documents || !Array.isArray(documents) || documents.length === 0) {
    return {
      coachDocuments: [],
      studentDocuments: []
    }
  }

  return documents.reduce(
    (
      acc: {
        coachDocuments: DocumentDto[]
        studentDocuments: DocumentDto[]
      },
      doc: DocumentDto
    ) => {
      if (doc?.documentAccessPermission?.code === 'COACH') {
        acc.coachDocuments.push(doc)
      } else if (doc?.documentAccessPermission?.code === 'STUDENT') {
        acc.studentDocuments.push(doc)
      }
      return acc
    },
    { coachDocuments: [], studentDocuments: [] }
  )
}
