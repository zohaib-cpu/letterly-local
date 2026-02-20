import { useToasts } from '@/context/toast-provider'
import { catchAxiosError } from '@/utils/catch-axios-error'
import { useForceLogoutLetterlyAdministratorUser } from '@/services/mutation/letterly-administrator/useForceLogoutLetterlyAdministratorUser'

export const useForceLogoutUser = (userId: string | number, userName: string) => {
  const forceLogout = useForceLogoutLetterlyAdministratorUser()
  const { addErrorToast, addSuccessToast } = useToasts()

  const handleSubmit = async () => {
    await forceLogout.mutateAsync([Number(userId)], {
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
