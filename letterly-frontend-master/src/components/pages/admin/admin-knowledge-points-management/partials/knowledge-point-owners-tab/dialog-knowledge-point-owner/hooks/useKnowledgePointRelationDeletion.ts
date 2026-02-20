import { useToasts } from '@/context/toast-provider'
import { QUERY_KEY } from '@/data/tanstack-key'
import { queryClient } from '@/lib/query-client'
import { useDeleteKnowledgePointOwner } from '@/services/mutation/useDeleteKnowledgePointOwner'
import { catchAxiosError } from '@/utils/catch-axios-error'

export const useKnowledgePointRelationDeletion = ({ onClose }: { onClose?: () => void } = {}) => {
  const { addErrorToast, addSuccessToast } = useToasts()

  const { mutate: removeKnowledgePointOwnerMutation } = useDeleteKnowledgePointOwner({
    onSuccess: () => {
      addSuccessToast('The relation has been successfully removed.')
      queryClient.invalidateQueries({ queryKey: [QUERY_KEY.KNOWLEDGE_POINT_OWNERS] })
      if (onClose) {
        onClose()
      }
    },
    onError: (error: Error) => {
      addErrorToast(catchAxiosError(error))
    }
  })

  return { removeKnowledgePointOwnerMutation }
}
