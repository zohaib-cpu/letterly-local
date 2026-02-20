import { SubmitHandler } from 'react-hook-form'
import { useToasts } from '@/context/toast-provider'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { queryClient } from '@/lib/query-client'
import { catchAxiosError } from '@/utils/catch-axios-error'
import { QUERY_INFINITE_KEY } from '@/data/tanstack-key'
import { OrganizationFormData } from '../types'
import { OrganizationDto } from '@/services/LetterlyApi'
import { useUpdateLetterlyAdminOrganization } from '@/services/mutation/useUpdateLetterlyAdministratorOrganization'
import { revalidateLetterlyAdministratorOrganizations } from '@/actions/letterly-administrator-organizations/revalidateLetterlyAdministratorOrganizations'

export const useSubmitUpdateOrganization = () => {
  const { addErrorToast, addSuccessToast } = useToasts()
  const { handleClose, dialogData } = useDialogContext<OrganizationDto>()
  const updateOrganizationMutation = useUpdateLetterlyAdminOrganization()

  const { id, organizationName, organizationShortName, documentMaxFileSize, videoMaxFileSize } =
    dialogData

  const handleSubmit: SubmitHandler<OrganizationFormData> = async (formData) => {
    const {
      is_active,
      is_meeting_portal,
      notes,
      organization_categories,
      name,
      short_name,
      point_contact,
      point_contact_email,
      phone_number,
      is_template,
      logo,
      video_max_file_size,
      document_max_file_size,
      frontend_url
    } = formData

    const basePayload = {
      active: is_active ?? false,
      isTemplate: is_template ?? false,
      logo: logo?.filesToUpload[0] ?? undefined,
      meetingPortal: is_meeting_portal ?? false,
      organizationCategoryId: organization_categories.value,
      pointOfContactEmailAddress: point_contact_email,
      pointOfContactName: point_contact,
      pointOfContactPhoneNumber: phone_number as string,
      notes: notes,
      frontendUrl: frontend_url,
      filesToRemove: [...(logo?.filesToRemove ?? [])]
    }

    const payload = {
      ...basePayload,
      ...(name !== organizationName ? { organizationName: name } : {}),
      ...(short_name !== organizationShortName ? { organizationShortName: short_name } : {}),
      ...(video_max_file_size && video_max_file_size !== videoMaxFileSize
        ? { videoMaxFileSize: video_max_file_size * 1000 * 1000 }
        : {}),
      ...(document_max_file_size && document_max_file_size !== documentMaxFileSize
        ? { documentMaxFileSize: document_max_file_size * 1000 * 1000 }
        : {})
    }

    await updateOrganizationMutation.mutateAsync([String(id), organizationName, payload], {
      onSuccess: async () => {
        await revalidateLetterlyAdministratorOrganizations(organizationName)
        // TODO: not sure why but invalidateQueries doesn't work for infiniteQuery - investigate/research this
        queryClient.resetQueries({
          queryKey: [QUERY_INFINITE_KEY.LETTERLY_ADMINISTRATOR_ORGANIZATIONS]
        })
        addSuccessToast('Organization updated successfully!')
        handleClose()
      },
      onError: (error) => {
        addErrorToast(catchAxiosError(error))
      }
    })
  }

  return handleSubmit
}
