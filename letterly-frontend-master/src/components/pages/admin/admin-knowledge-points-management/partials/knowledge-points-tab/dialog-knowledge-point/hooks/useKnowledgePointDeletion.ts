import { useToasts } from '@/context/toast-provider'
import { QUERY_KEY } from '@/data/tanstack-key'
import { queryClient } from '@/lib/query-client'
import { useDeleteKnowledgePoint } from '@/services/mutation/useDeleteKnowledgePoint'
import { catchAxiosError } from '@/utils/catch-axios-error'

export const useKnowledgePointDeletion = ({ onClose }: { onClose?: () => void } = {}) => {
  const { addErrorToast, addSuccessToast } = useToasts()

  const { mutate: removeKnowledgePointMutation } = useDeleteKnowledgePoint({
    onSuccess: () => {
      addSuccessToast('The knowledge point was successfully removed.')
      queryClient.invalidateQueries({ queryKey: [QUERY_KEY.KNOWLEDGE_POINTS] })
      if (onClose) {
        onClose()
      }
    },
    onError: (error: Error) => {
      addErrorToast(catchAxiosError(error))
    }
  })

  return { removeKnowledgePointMutation }
}
