import { useOrganization } from '@/hooks/useOrganization'
import { useToasts } from '@/context/toast-provider'
import { catchAxiosError } from '@/utils/catch-axios-error'
import { useRemoveAccessCodeAdminOrganizationUser } from '@/services/mutation/useRemoveAccessCodeAdminOrganizationUser'

export const useSubmitClearAccessCode = (userId: string | number, userName: string) => {
  const { organization } = useOrganization()
  const removeAccessCode = useRemoveAccessCodeAdminOrganizationUser()
  const { addErrorToast, addSuccessToast } = useToasts()

  const handleSubmit = async () => {
    await removeAccessCode.mutateAsync([Number(userId), organization], {
      onSuccess: () => {
        addSuccessToast(`${userName} access code has been cleared`)
      },
      onError: (error) => {
        addErrorToast(catchAxiosError(error))
      }
    })
  }

  return handleSubmit
}
