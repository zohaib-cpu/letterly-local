import { useDocumentViewPrivate } from '@/services/internalMutation/useDocumentViewPrivate'
import { useOrganization } from '@/hooks/useOrganization'
import { useToasts } from '@/context/toast-provider'
import { catchAxiosError } from '@/utils/catch-axios-error'
import { DocumentViewResponse, DocumentViewError } from '@/types/documents'

export const useViewDocument = () => {
  const { organization } = useOrganization()
  const { addErrorToast } = useToasts()

  const documentView = useDocumentViewPrivate({
    onSuccess: (data: DocumentViewResponse) => {
      const viewUrl = `/api/${organization}/documents/view?url=${encodeURIComponent(data.documentUrl)}`
      window.open(viewUrl, '_blank')
    },
    onError: (error: DocumentViewError) => {
      addErrorToast(catchAxiosError(error))
    }
  })

  const handleView = async (documentUrl: string) => {
    try {
      await documentView.mutateAsync([organization, documentUrl])
    } catch (error) {
      console.error(error)
    }
  }

  return {
    handleView,
    isLoading: documentView.isPending
  }
}
