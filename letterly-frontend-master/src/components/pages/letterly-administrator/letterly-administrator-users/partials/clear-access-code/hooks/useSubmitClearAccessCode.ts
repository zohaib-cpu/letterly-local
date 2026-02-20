import { useToasts } from '@/context/toast-provider'
import { catchAxiosError } from '@/utils/catch-axios-error'
import { useRemoveAccessCodeLetterlyAdministratorUser } from '@/services/mutation/letterly-administrator/useRemoveAccessCodeLetterlyAdministratorUser'

export const useSubmitClearAccessCode = (userId: string | number, userName: string) => {
  const removeAccessCode = useRemoveAccessCodeLetterlyAdministratorUser()
  const { addErrorToast, addSuccessToast } = useToasts()

  const handleSubmit = async () => {
    await removeAccessCode.mutateAsync([Number(userId)], {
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
