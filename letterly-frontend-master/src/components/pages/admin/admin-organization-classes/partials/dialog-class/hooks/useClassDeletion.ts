import { useToasts } from '@/context/toast-provider'
import { QUERY_KEY } from '@/data/tanstack-key'
import { queryClient } from '@/lib/query-client'
import { useRemoveClass } from '@/services/mutation/useRemoveClass'

export const useClassDeletion = ({ onClose }: { onClose?: () => void } = {}) => {
  const { addErrorToast, addSuccessToast } = useToasts()

  const { mutate: removeClassMutation } = useRemoveClass({
    onSuccess: () => {
      addSuccessToast('The class was successfully removed.')
      queryClient.invalidateQueries({ queryKey: [QUERY_KEY.CLASSES] })
      if (onClose) {
        onClose()
      }
    },
    onError: () => {
      addErrorToast('Something went wrong!')
    }
  })

  return { removeClassMutation }
}
