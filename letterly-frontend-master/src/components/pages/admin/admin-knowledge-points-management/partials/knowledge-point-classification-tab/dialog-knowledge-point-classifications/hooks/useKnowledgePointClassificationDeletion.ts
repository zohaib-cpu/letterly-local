import { useToasts } from '@/context/toast-provider'
import { QUERY_INFINITE_KEY, QUERY_KEY } from '@/data/tanstack-key'
import { queryClient } from '@/lib/query-client'
import { useDeleteKnowledgePointClassification } from '@/services/mutation/useDeleteKnowledgePointClassification'
import { catchAxiosError } from '@/utils/catch-axios-error'

export const useKnowledgePointClassificationDeletion = ({
  onClose
}: { onClose?: () => void } = {}) => {
  const { addErrorToast, addSuccessToast } = useToasts()

  const { mutate: removeKnowledgePointClassificationMutation } =
    useDeleteKnowledgePointClassification({
      onSuccess: () => {
        addSuccessToast('The classification was successfully removed.')
        queryClient.invalidateQueries({ queryKey: [QUERY_KEY.KNOWLEDGE_POINT_CLASSIFICATIONS] })
        queryClient.resetQueries({
          queryKey: [QUERY_INFINITE_KEY.KNOWLEDGE_POINT_CLASSIFICATIONS]
        })
        if (onClose) {
          onClose()
        }
      },
      onError: (error: Error) => {
        addErrorToast(catchAxiosError(error))
      }
    })

  return { removeKnowledgePointClassificationMutation }
}
