import { useOrganization } from '@/hooks/useOrganization'
import { useToasts } from '@/context/toast-provider'
import { catchAxiosError } from '@/utils/catch-axios-error'
import { useForceLogoutAdminOrganizationUser } from '@/services/mutation/useForceLogoutAdminOrganizationUser'

export const useForceLogoutUser = (userId: string | number, userName: string) => {
  const { organization } = useOrganization()
  const forceLogout = useForceLogoutAdminOrganizationUser()
  const { addErrorToast, addSuccessToast } = useToasts()

  const handleSubmit = async () => {
    await forceLogout.mutateAsync([Number(userId), organization], {
      onSuccess: () => {
        addSuccessToast(`User ${userName} has been successfully logged out`)
      },
      onError: (error) => {
        console.log(error)

        addErrorToast(catchAxiosError(error))
      }
    })
  }

  return handleSubmit
}
