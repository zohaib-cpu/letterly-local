import { useToasts } from '@/context/toast-provider'
import { QUERY_KEY } from '@/data/tanstack-key'
import { queryClient } from '@/lib/query-client'
import { useDeleteAdminCoach } from '@/services/mutation/useDeleteAdminCoach'

export const useCoachDeletion = ({ onClose }: { onClose?: () => void } = {}) => {
  const { addErrorToast, addSuccessToast } = useToasts()

  const { mutate: deleteCoachMutation } = useDeleteAdminCoach({
    onSuccess: () => {
      addSuccessToast('The coach was successfully removed.')
      queryClient.invalidateQueries({ queryKey: [QUERY_KEY.GET_COACHES] })
      if (onClose) {
        onClose()
      }
    },
    onError: () => {
      addErrorToast('Something went wrong!')
    }
  })

  return { deleteCoachMutation }
}
