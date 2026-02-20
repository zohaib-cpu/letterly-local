import { useDocumentDownloadPrivate } from '@/services/internalMutation/useDocumentDownloadPrivate'
import { useOrganization } from '@/hooks/useOrganization'
import { DocumentDto } from '@/services/LetterlyApi'
import { useToasts } from '@/context/toast-provider'
import { catchAxiosError } from '@/utils/catch-axios-error'
import {
  DocumentDownloadResponse,
  DocumentDownloadError,
  DocumentVariables
} from '@/types/documents'

export const useDownloadDocument = () => {
  const { organization } = useOrganization()
  const { addErrorToast } = useToasts()

  const documentDownload = useDocumentDownloadPrivate({
    onSuccess: (data: DocumentDownloadResponse, variables: DocumentVariables) => {
      const [, , filename] = variables

      const downloadUrl = `/api/${organization}/documents/download?url=${encodeURIComponent(data.documentUrl)}&filename=${encodeURIComponent(filename)}`

      const link = document.createElement('a')
      link.href = downloadUrl
      link.download = filename
      link.target = '_blank'

      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    },
    onError: (error: DocumentDownloadError) => {
      addErrorToast(catchAxiosError(error))
    }
  })

  const handleDownload = async (doc: DocumentDto) => {
    try {
      await documentDownload.mutateAsync([organization, doc.documentUrl, doc.title])
    } catch (error) {
      console.error(error)
    }
  }

  return {
    handleDownload,
    isLoading: documentDownload.isPending
  }
}
