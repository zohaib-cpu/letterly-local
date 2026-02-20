import { useOrganization } from '@/hooks/useOrganization'
import { useToasts } from '@/context/toast-provider'
import { catchAxiosError } from '@/utils/catch-axios-error'
import { queryClient } from '@/lib/query-client'
import { QUERY_KEY } from '@/data/tanstack-key'
import { useUpdateAdminOrganizationReinitializeUser } from '@/services/mutation/useUpdateAdminOrganizationReinitializeUser'
import { useUpdateAdminOrganizationReinitializeInsights } from '@/services/mutation/useUpdateAdminOrganizationReinitializeInsights'

export const useReinitializeUser = (
  userId: string | number,
  userName: string,
  type: 'user' | 'insights'
) => {
  const { organization } = useOrganization()
  const reinitializeUser = useUpdateAdminOrganizationReinitializeUser()
  const reinitializeInsights = useUpdateAdminOrganizationReinitializeInsights()
  const { addErrorToast, addSuccessToast } = useToasts()

  const handleSubmit = async () => {
    type === 'user'
      ? await reinitializeUser.mutateAsync([Number(userId), organization], {
          onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: [QUERY_KEY.ADMIN_ORGANIZATION_USERS] })
            addSuccessToast(`User ${userName} has been reinitialized`)
          },
          onError: (error) => {
            addErrorToast(catchAxiosError(error))
          }
        })
      : await reinitializeInsights.mutateAsync([Number(userId), organization], {
          onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: [QUERY_KEY.ADMIN_ORGANIZATION_USERS] })
            addSuccessToast(`User's ${userName} insights has been reinitialized`)
          },
          onError: (error) => {
            addErrorToast(catchAxiosError(error))
          }
        })
  }

  return handleSubmit
}
