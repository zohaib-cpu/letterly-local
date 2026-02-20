import { useQueryClient } from '@tanstack/react-query'
import { useToasts } from '@/context/toast-provider'
import { useUserLinkGoogleAccount } from '@/services/mutation/useUserLinkGoogleAccount'
import { QUERY_KEY } from '@/data/tanstack-key'
import { catchAxiosError } from '@/utils/catch-axios-error'
import { useOrganization } from '@/hooks/useOrganization'

export const useSubmitLinkGoogleAccount = () => {
  const queryClient = useQueryClient()
  const { addErrorToast, addSuccessToast } = useToasts()
  const linkGoogleAccount = useUserLinkGoogleAccount()
  const { organization } = useOrganization()

  const handleSubmit = async (googleToken: string) => {
    const result = await linkGoogleAccount.mutateAsync([organization, { googleToken }], {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: [QUERY_KEY.USER_PROFILE]
        })

        addSuccessToast('Google account has been successfully linked.')
      },
      onError: (error) => {
        addErrorToast(catchAxiosError(error))
      }
    })

    return result
  }

  return {
    handleSubmit,
    isPending: linkGoogleAccount.isPending
  }
}
