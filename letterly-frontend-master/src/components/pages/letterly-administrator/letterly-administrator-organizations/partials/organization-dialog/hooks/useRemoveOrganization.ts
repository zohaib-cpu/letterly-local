import { useToasts } from '@/context/toast-provider'
import { QUERY_KEY } from '@/data/tanstack-key'
import { queryClient } from '@/lib/query-client'
import { useDeleteLetterlyAdministratorOrganization } from '@/services/mutation/useDeleteLetterlyAdministratorOrganization'
import { catchAxiosError } from '@/utils/catch-axios-error'

export const useRemoveOrganization = () => {
  const { addErrorToast, addSuccessToast } = useToasts()

  const { mutate: removeOrganization } = useDeleteLetterlyAdministratorOrganization({
    onSuccess: () => {
      addSuccessToast('Organization successfully removed')
      queryClient.invalidateQueries({
        queryKey: [QUERY_KEY.LETTERLY_ADMINISTRATOR_ORGANIZATIONS]
      })
    },
    onError: (error: Error) => {
      addErrorToast(catchAxiosError(error))
    }
  })

  return { removeOrganization }
}
