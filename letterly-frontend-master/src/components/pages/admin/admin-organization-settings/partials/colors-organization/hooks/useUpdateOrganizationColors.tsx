import { useOrganization } from '@/hooks/useOrganization'
import { SubmitHandler } from 'react-hook-form'
import { useToasts } from '@/context/toast-provider'
import { catchAxiosError } from '@/utils/catch-axios-error'
import { ColorsOrganizationFormData } from '../types'
import { useUpdateAdminOrganization } from '@/services/mutation/useUpdateAdminOrganization'
import { revalidateOrganizationConfiguration } from '@/actions'
import { revalidateLetterlyAdministratorOrganizations } from '@/actions/letterly-administrator-organizations/revalidateLetterlyAdministratorOrganizations'

export const useUpdateOrganizationColors = ({ id }: { id: string }) => {
  const { organization } = useOrganization()
  const { addErrorToast, addSuccessToast } = useToasts()
  const updateOrganization = useUpdateAdminOrganization()

  const handleSubmit: SubmitHandler<ColorsOrganizationFormData> = async (formData) => {
    await updateOrganization.mutateAsync(
      [
        id,
        organization,
        {
          colors: {
            ...(formData.primary ? { primary: formData.primary } : {}),
            ...(formData.secondary ? { secondary: formData.secondary } : {}),
            ...(formData.body ? { body: formData.body } : {}),
            ...(formData.gray500 ? { gray500: formData.gray500 } : {}),
            ...(formData.main_gradient_start
              ? { gradientMainStart: formData.main_gradient_start }
              : {}),
            ...(formData.main_gradient_end ? { gradientMainEnd: formData.main_gradient_end } : {})
          }
        }
      ],
      {
        onSuccess: async () => {
          await revalidateOrganizationConfiguration(organization)
          await revalidateLetterlyAdministratorOrganizations(organization)
          addSuccessToast(`Organization Colors has been successfully updated.`)
        },
        onError: (error) => {
          addErrorToast(catchAxiosError(error))
        }
      }
    )
  }

  return handleSubmit
}
