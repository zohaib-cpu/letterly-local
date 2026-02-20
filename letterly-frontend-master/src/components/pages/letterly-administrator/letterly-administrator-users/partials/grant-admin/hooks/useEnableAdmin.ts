import { GrantAdminProps } from '@/components/pages/letterly-administrator/letterly-administrator-users/partials/grant-admin/grant-admin'
import { useCreateLetterlyAdministratorEnableLocalAdmin } from '@/services/mutation/letterly-administrator/useCreateLetterlyAdministratorEnableLocalAdmin'
import { useCreateLetterlyAdministratorEnableLocalSuperAdmin } from '@/services/mutation/letterly-administrator/useCreateLetterlyAdministratorEnableLocalSuperAdmin'
import { useCreateLettterlyAdministratorEnableLetterlyAdmin } from '@/services/mutation/letterly-administrator/useCreateLetterlyAdministratorEnableLetterlyAdmin'
import { catchAxiosError } from '@/utils/catch-axios-error'
import { useToasts } from '@/context/toast-provider'
import { queryClient } from '@/lib/query-client'
import { QUERY_KEY } from '@/data/tanstack-key'

export const useEnableAdmin = (props: GrantAdminProps) => {
  const { type, userId, userName } = props

  const { addSuccessToast, addErrorToast } = useToasts()
  const enableLocalAdmin = useCreateLetterlyAdministratorEnableLocalAdmin()
  const enableLocalSuperAdmin = useCreateLetterlyAdministratorEnableLocalSuperAdmin()
  const enableLetterlyAdmin = useCreateLettterlyAdministratorEnableLetterlyAdmin()

  const handleSubmit = async () => {
    try {
      if (type === 'local-admin') {
        await enableLocalAdmin.mutateAsync([userId], {
          onSuccess: () => {
            addSuccessToast(`User ${userName} Local Administrator privilege granted`)
            queryClient.invalidateQueries({ queryKey: [QUERY_KEY.LETTERLY_ADMINISTRATOR_USERS] })
          },
          onError: (error) => {
            addErrorToast(catchAxiosError(error))
          }
        })
      }

      if (type === 'local-super-admin') {
        await enableLocalSuperAdmin.mutateAsync([userId], {
          onSuccess: () => {
            addSuccessToast(`User ${userName} Local Super Administrator privilege granted`)
            queryClient.invalidateQueries({ queryKey: [QUERY_KEY.LETTERLY_ADMINISTRATOR_USERS] })
          },
          onError: (error) => {
            addErrorToast(catchAxiosError(error))
          }
        })
      }

      if (type === 'letterly-admin') {
        await enableLetterlyAdmin.mutateAsync([userId], {
          onSuccess: () => {
            addSuccessToast(`User ${userName} Local Letterly Administrator privilege granted`)
            queryClient.invalidateQueries({ queryKey: [QUERY_KEY.LETTERLY_ADMINISTRATOR_USERS] })
          },
          onError: (error) => {
            addErrorToast(catchAxiosError(error))
          }
        })
      }
    } catch (error) {
      catchAxiosError(error)
    }
  }

  return handleSubmit
}
