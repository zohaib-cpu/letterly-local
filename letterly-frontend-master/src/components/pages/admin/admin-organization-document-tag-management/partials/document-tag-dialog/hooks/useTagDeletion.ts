import { useToasts } from '@/context/toast-provider'
import { QUERY_KEY } from '@/data/tanstack-key'
import { queryClient } from '@/lib/query-client'
import { useRemoveDocumentTagType } from '@/services/mutation/useRemoveDocumentTagType'

export const useTagDeletion = ({ onClose }: { onClose?: () => void } = {}) => {
  const { addErrorToast, addSuccessToast } = useToasts()

  const { mutate: removeTagMutation } = useRemoveDocumentTagType({
    onSuccess: () => {
      addSuccessToast('The tag was successfully removed.')
      queryClient.invalidateQueries({ queryKey: [QUERY_KEY.DOCUMENT_TAGS_TYPES] })
      if (onClose) {
        onClose()
      }
    },
    onError: () => {
      addErrorToast('Something went wrong!')
    }
  })

  return { removeTagMutation }
}
