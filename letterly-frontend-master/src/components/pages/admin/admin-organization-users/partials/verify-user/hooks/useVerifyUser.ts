import { useOrganization } from '@/hooks/useOrganization'
import { useToasts } from '@/context/toast-provider'
import { catchAxiosError } from '@/utils/catch-axios-error'
import { useUpdateAdminOrganizationForceVerifyAttributes } from '@/services/mutation/useUpdateAdminOrganizationForceVerifyAttributes'
import { queryClient } from '@/lib/query-client'
import { QUERY_KEY } from '@/data/tanstack-key'

export const useVerifyUser = (
  userId: string | number,
  userName: string,
  type: 'email' | 'phone_number'
) => {
  const { organization } = useOrganization()
  const verifyAttributes = useUpdateAdminOrganizationForceVerifyAttributes()
  const { addErrorToast, addSuccessToast } = useToasts()

  const handleSubmit = async () => {
    await verifyAttributes.mutateAsync(
      [
        Number(userId),
        organization,
        {
          attributes: [type]
        }
      ],
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: [QUERY_KEY.ADMIN_ORGANIZATION_USERS] })
          addSuccessToast(`User ${userName} has been successfully verified`)
        },
        onError: (error) => {
          addErrorToast(catchAxiosError(error))
        }
      }
    )
  }

  return handleSubmit
}
