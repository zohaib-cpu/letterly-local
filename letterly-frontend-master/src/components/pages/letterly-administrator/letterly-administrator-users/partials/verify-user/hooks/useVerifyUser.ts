import { useToasts } from '@/context/toast-provider'
import { catchAxiosError } from '@/utils/catch-axios-error'
import { queryClient } from '@/lib/query-client'
import { QUERY_KEY } from '@/data/tanstack-key'
import { useUpdateLetterlyAdministratorForceVerifyAttributes } from '@/services/mutation/letterly-administrator/useUpdateLetterlyAdministratorForceVerifyAttributes'

export const useVerifyUser = (
  userId: string | number,
  userName: string,
  type: 'email' | 'phone_number'
) => {
  const verifyAttributes = useUpdateLetterlyAdministratorForceVerifyAttributes()
  const { addErrorToast, addSuccessToast } = useToasts()

  const handleSubmit = async () => {
    await verifyAttributes.mutateAsync(
      [
        Number(userId),
        {
          attributes: [type]
        }
      ],
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: [QUERY_KEY.LETTERLY_ADMINISTRATOR_USERS] })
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
