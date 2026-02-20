import { useToasts } from '@/context/toast-provider'
import { catchAxiosError } from '@/utils/catch-axios-error'
import { useSetPasswordExpiredLetterlyAdministrator } from '@/services/mutation/letterly-administrator/useSetPasswordExpiredLetterlyAdministrator'

export const useSubmitForceNewPassword = (userId: string | number, userName: string) => {
  const setPasswordExpired = useSetPasswordExpiredLetterlyAdministrator()
  const { addErrorToast, addSuccessToast } = useToasts()

  const handleSubmit = async () => {
    await setPasswordExpired.mutateAsync([Number(userId)], {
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
