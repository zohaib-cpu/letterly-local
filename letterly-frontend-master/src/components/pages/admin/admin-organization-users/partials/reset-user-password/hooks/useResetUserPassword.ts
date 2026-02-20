import { useOrganization } from '@/hooks/useOrganization'
import { useToasts } from '@/context/toast-provider'
import { catchAxiosError } from '@/utils/catch-axios-error'
import { useResetPasswordAdminOrganizationUser } from '@/services/mutation/useResetPasswordAdminOrganizationUser'

export const useResetUserPassword = (userId: string | number, userName: string) => {
  const { organization } = useOrganization()
  const resetPassword = useResetPasswordAdminOrganizationUser()
  const { addErrorToast, addSuccessToast, addInfoToast } = useToasts()

  const handleSubmit = async () => {
    await resetPassword.mutateAsync([Number(userId), organization], {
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
