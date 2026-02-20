import { useOrganization } from '@/hooks/useOrganization'
import { useToasts } from '@/context/toast-provider'
import { catchAxiosError } from '@/utils/catch-axios-error'
import { useSetPasswordExpiredAdminOrganization } from '@/services/mutation/useSetPasswordExpiredAdminOrganization'

export const useSubmitForceNewPassword = (userId: string | number, userName: string) => {
  const { organization } = useOrganization()
  const setPasswordExpired = useSetPasswordExpiredAdminOrganization()
  const { addErrorToast, addSuccessToast } = useToasts()

  const handleSubmit = async () => {
    await setPasswordExpired.mutateAsync([Number(userId), organization], {
      onSuccess: () => {
        addSuccessToast(`${userName} password expired`)
      },
      onError: (error) => {
        addErrorToast(catchAxiosError(error))
      }
    })
  }

  return handleSubmit
}
