import { GrantAdminProps } from '@/components/pages/letterly-administrator/letterly-administrator-users/partials/grant-admin/grant-admin'
import { catchAxiosError } from '@/utils/catch-axios-error'
import { useToasts } from '@/context/toast-provider'
import { queryClient } from '@/lib/query-client'
import { QUERY_KEY } from '@/data/tanstack-key'
import { useCreateOrganizationAdministratorEnableLocalAdmin } from '@/services/mutation/useCreateOrganizationAdministratorEnableLocalAdmin'
import { useCreateOrganizationAdministratorEnableLocalSuperAdmin } from '@/services/mutation/useCreateOrganizationAdministratorEnableLocalSuperAdmin'
import { useOrganization } from '@/hooks/useOrganization'

export const useEnableAdmin = (props: GrantAdminProps) => {
  const { type, userId, userName } = props
  const { organization } = useOrganization()

  const { addSuccessToast, addErrorToast } = useToasts()
  const enableLocalAdmin = useCreateOrganizationAdministratorEnableLocalAdmin()
  const enableLocalSuperAdmin = useCreateOrganizationAdministratorEnableLocalSuperAdmin()

  const handleSubmit = async () => {
    try {
      if (type === 'local-admin') {
        await enableLocalAdmin.mutateAsync([userId, organization], {
          onSuccess: () => {
            addSuccessToast(`User ${userName} Local Administrator privilege granted`)
            queryClient.invalidateQueries({ queryKey: [QUERY_KEY.ADMIN_ORGANIZATION_USERS] })
          },
          onError: (error) => {
            addErrorToast(catchAxiosError(error))
          }
        })
      }

      if (type === 'local-super-admin') {
        await enableLocalSuperAdmin.mutateAsync([userId, organization], {
          onSuccess: () => {
            addSuccessToast(`User ${userName} Local Super Administrator privilege granted`)
            queryClient.invalidateQueries({ queryKey: [QUERY_KEY.ADMIN_ORGANIZATION_USERS] })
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
