import { useToasts } from '@/context/toast-provider'
import { catchAxiosError } from '@/utils/catch-axios-error'
import { useResetPasswordLetterlyAdministratorUser } from '@/services/mutation/letterly-administrator/useResetPasswordLetterlyAdministratorUser'

export const useResetUserPassword = (userId: string | number, userName: string) => {
  const resetPassword = useResetPasswordLetterlyAdministratorUser()
  const { addErrorToast, addSuccessToast, addInfoToast } = useToasts()

  const handleSubmit = async () => {
    await resetPassword.mutateAsync([Number(userId)], {
      onSuccess: ({ data }) => {
        // @ts-expect-error - api type
        const message = data?.details?.message

        data.status
          ? addSuccessToast(message ?? `User ${userName} has been successfully reset`)
          : addInfoToast(message ?? `Operation could not be completed. Please try again.`)
      },
      onError: (error) => {
        console.log(error)

        addErrorToast(catchAxiosError(error))
      }
    })
  }

  return handleSubmit
}
