import { useOrganization } from '@/hooks/useOrganization'
import { SubmitHandler } from 'react-hook-form'
import { useToasts } from '@/context/toast-provider'
import { catchAxiosError } from '@/utils/catch-axios-error'
import { useUpdateAdminOrganization } from '@/services/mutation/useUpdateAdminOrganization'
import { revalidateOrganizationConfiguration } from '@/actions'
import { RobotsTxOrganizationFormData } from '../types'
import { revalidateLetterlyAdministratorOrganizations } from '@/actions/letterly-administrator-organizations/revalidateLetterlyAdministratorOrganizations'
import { revalidateRobots } from '@/actions/robots/revalidateRobots'

export const useUpdateOrganizationRobots = ({ id }: { id: string }) => {
  const { organization } = useOrganization()
  const { addErrorToast, addSuccessToast } = useToasts()
  const updateOrganization = useUpdateAdminOrganization()

  const handleSubmit: SubmitHandler<RobotsTxOrganizationFormData> = async (formData) => {
    await updateOrganization.mutateAsync(
      [
        id,
        organization,
        {
          robotsTxt: formData.robots_txt ?? ''
        }
      ],
      {
        onSuccess: async () => {
          await revalidateOrganizationConfiguration(organization)
          await revalidateLetterlyAdministratorOrganizations(organization)
          await revalidateRobots()
          addSuccessToast(`Organization Robots has been successfully updated.`)
        },
        onError: (error) => {
          addErrorToast(catchAxiosError(error))
        }
      }
    )
  }

  return handleSubmit
}
