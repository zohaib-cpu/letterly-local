import { useOrganization } from '@/hooks/useOrganization'
import { useToasts } from '@/context/toast-provider'
import { catchAxiosError } from '@/utils/catch-axios-error'
import { useRemoveUserAdminOrganizationUser } from '@/services/mutation/useRemoveUserAdminOrganizationUser'
import { queryClient } from '@/lib/query-client'
import { QUERY_KEY } from '@/data/tanstack-key'

export const useSubmitRemoveUser = (userId: string | number, userName: string) => {
  const { organization } = useOrganization()
  const removeUser = useRemoveUserAdminOrganizationUser()
  const { addErrorToast, addSuccessToast } = useToasts()

  const handleSubmit = async () => {
    await removeUser.mutateAsync([Number(userId), organization], {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: [QUERY_KEY.ADMIN_ORGANIZATION_USERS] })
        addSuccessToast(`${userName} has been removed`)
      },
      onError: (error) => {
        addErrorToast(catchAxiosError(error))
      }
    })
  }

  return handleSubmit
}
