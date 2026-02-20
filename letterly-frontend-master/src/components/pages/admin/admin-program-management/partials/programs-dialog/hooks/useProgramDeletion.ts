import { useToasts } from '@/context/toast-provider'
import { QUERY_KEY } from '@/data/tanstack-key'
import { queryClient } from '@/lib/query-client'
import { useDeleteAdminProgram } from '@/services/mutation/useDeleteAdminProgram'

export const useProgramDeletion = ({ onClose }: { onClose?: () => void } = {}) => {
  const { addErrorToast, addSuccessToast } = useToasts()

  const { mutate: removeProgram } = useDeleteAdminProgram({
    onSuccess: () => {
      addSuccessToast('The program was successfully removed.')
      queryClient.invalidateQueries({ queryKey: [QUERY_KEY.ADMIN_PROGRAMS] })
      if (onClose) {
        onClose()
      }
    },
    onError: () => {
      addErrorToast('Something went wrong!')
    }
  })

  return { removeProgram }
}
