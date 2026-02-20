import { useOrganization } from '@/hooks/useOrganization'
import { SubmitHandler } from 'react-hook-form'
import { useToasts } from '@/context/toast-provider'
import { catchAxiosError } from '@/utils/catch-axios-error'
import { useUpdateAdminOrganization } from '@/services/mutation/useUpdateAdminOrganization'
import { CustomCSSOrganizationFormData } from '../types'
import { revalidateOrganizationConfiguration } from '@/actions'
import { revalidateLetterlyAdministratorOrganizations } from '@/actions/letterly-administrator-organizations/revalidateLetterlyAdministratorOrganizations'

export const useUpdateOrganizationCustomCSS = ({ id }: { id: string }) => {
  const { organization } = useOrganization()
  const { addErrorToast, addSuccessToast } = useToasts()
  const updateOrganization = useUpdateAdminOrganization()

  const handleSubmit: SubmitHandler<CustomCSSOrganizationFormData> = async (formData) => {
    await updateOrganization.mutateAsync(
      [
        id,
        organization,
        {
          css: formData.custom_css
        }
      ],
      {
        onSuccess: async () => {
          await revalidateOrganizationConfiguration(organization)
          await revalidateLetterlyAdministratorOrganizations(organization)
          addSuccessToast(`Organization Custom CSS has been successfully updated.`)
        },
        onError: (error) => {
          addErrorToast(catchAxiosError(error))
        }
      }
    )
  }

  return handleSubmit
}
