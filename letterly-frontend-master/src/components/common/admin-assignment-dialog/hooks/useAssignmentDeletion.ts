import { queryClient } from '../../../../lib/query-client'
import { QUERY_KEY } from '../../../../data/tanstack-key'
import { useToasts } from '@/context/toast-provider'
import { useDeleteAssignment } from '@/services/mutation/useDeleteAssignment'

export const useAssignmentDeletion = ({ onClose }: { onClose?: () => void } = {}) => {
  const { addErrorToast, addSuccessToast } = useToasts()

  const { mutate: deleteAssignmentMutation, isPending } = useDeleteAssignment({
    onSuccess: () => {
      addSuccessToast('The Assignment was successfully removed.')
      queryClient.invalidateQueries({ queryKey: [QUERY_KEY.ADMIN_ASSIGMENTS] })
      queryClient.invalidateQueries({ queryKey: [QUERY_KEY.ADMIN_GLOBAL_ASSIGNMENTS] })
      if (onClose) {
        onClose()
      }
    },
    onError: () => {
      addErrorToast('Something went wrong!')
    }
  })

  return { deleteAssignmentMutation, isPending }
}
