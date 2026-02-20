import { useOrganization } from '@/hooks/useOrganization'
import { SubmitHandler } from 'react-hook-form'
import { useToasts } from '@/context/toast-provider'
import { catchAxiosError } from '@/utils/catch-axios-error'
import { AssetsOrganizationFormData } from '../types'
import { useUpdateAdminOrganization } from '@/services/mutation/useUpdateAdminOrganization'
import { revalidateOrganizationConfiguration } from '@/actions'
import { revalidateLetterlyAdministratorOrganizations } from '@/actions/letterly-administrator-organizations/revalidateLetterlyAdministratorOrganizations'

export const useUpdateOrganizationAssets = ({ id }: { id: string }) => {
  const { organization } = useOrganization()
  const { addErrorToast, addSuccessToast } = useToasts()
  const updateOrganization = useUpdateAdminOrganization()

  const handleSubmit: SubmitHandler<AssetsOrganizationFormData> = async (formData) => {
    await updateOrganization.mutateAsync(
      [
        id,
        organization,
        {
          banner: formData.header_banner.filesToUpload[0],
          logo: formData.logo.filesToUpload[0],
          favicon: formData.favicon.filesToUpload[0],
          filesToRemove: [
            ...(formData?.logo?.filesToRemove ?? []),
            ...(formData?.header_banner?.filesToRemove ?? []),
            ...(formData?.favicon?.filesToRemove ?? [])
          ]
        }
      ],
      {
        onSuccess: async () => {
          await revalidateOrganizationConfiguration(organization)
          await revalidateLetterlyAdministratorOrganizations(organization)
          addSuccessToast(`Organization Assets has been successfully updated.`)
        },
        onError: (error) => {
          addErrorToast(catchAxiosError(error))
        }
      }
    )
  }

  return handleSubmit
}
