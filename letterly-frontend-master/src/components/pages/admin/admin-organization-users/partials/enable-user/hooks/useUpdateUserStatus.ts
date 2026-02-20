import { useSetEnabledAdminOrganizationUser } from '@/services/mutation/useSetEnabledAdminOrganizationUser'
import { useOrganization } from '@/hooks/useOrganization'
import { useToasts } from '@/context/toast-provider'
import { catchAxiosError } from '@/utils/catch-axios-error'
import { queryClient } from '@/lib/query-client'
import { QUERY_KEY } from '@/data/tanstack-key'

export const useUpdateUserStatus = (
  isActive: boolean,
  userId: string | number,
  userName: string
) => {
  const { organization } = useOrganization()
  const updateUserStatus = useSetEnabledAdminOrganizationUser()
  const { addErrorToast, addSuccessToast } = useToasts()

  const handleSubmit = async () => {
    await updateUserStatus.mutateAsync(
      [
        Number(userId),
        organization,
        {
          enabled: !isActive
        }
      ],
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: [QUERY_KEY.ADMIN_ORGANIZATION_USERS] })
          addSuccessToast(
            `User ${userName} status has been changed to ${isActive ? 'inactive' : 'active'}`
          )
        },
        onError: (error) => {
          console.log(error)

          addErrorToast(catchAxiosError(error))
        }
      }
    )
  }

  return handleSubmit
}
