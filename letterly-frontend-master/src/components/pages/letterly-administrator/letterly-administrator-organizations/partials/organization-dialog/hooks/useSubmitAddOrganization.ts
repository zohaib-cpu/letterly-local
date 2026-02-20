import { SubmitHandler } from 'react-hook-form'
import { useToasts } from '@/context/toast-provider'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { queryClient } from '@/lib/query-client'
import { catchAxiosError } from '@/utils/catch-axios-error'
import { QUERY_INFINITE_KEY, QUERY_KEY } from '@/data/tanstack-key'
import { OrganizationFormData } from '../types'
import { useCreateLetterlyAdministratorOrganization } from '@/services/mutation/useCreateLetterlyAdministratorOrganization'

export const useSubmitAddOrganization = () => {
  const { addErrorToast, addSuccessToast } = useToasts()
  const { handleClose } = useDialogContext()
  const addOrganizationMutation = useCreateLetterlyAdministratorOrganization()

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
      organization_clone_id,
      is_template,
      logo,
      video_max_file_size,
      document_max_file_size,
      frontend_url
    } = formData

    await addOrganizationMutation.mutateAsync(
      [
        {
          active: is_active ?? false,
          isTemplate: is_template ?? false,
          logo: logo?.filesToUpload[0] ?? undefined,
          meetingPortal: is_meeting_portal ?? false,
          organizationCategoryId: organization_categories.value,
          organizationName: name,
          organizationShortName: short_name,
          pointOfContactEmailAddress: point_contact_email,
          pointOfContactName: point_contact,
          pointOfContactPhoneNumber: phone_number as string,
          ...(video_max_file_size ? { videoMaxFileSize: video_max_file_size * 1000 * 1000 } : {}),
          ...(document_max_file_size
            ? { documentMaxFileSize: document_max_file_size * 1000 * 1000 }
            : {}),
          ...(notes ? { notes: notes } : {}),
          ...(organization_clone_id
            ? { cloneFromOrganizationId: organization_clone_id.value }
            : {}),
          ...(frontend_url ? { frontendUrl: frontend_url } : {})
        }
      ],
      {
        onSuccess: () => {
          queryClient.invalidateQueries({
            queryKey: [QUERY_KEY.LETTERLY_ADMINISTRATOR_ORGANIZATIONS]
          })
          // TODO: not sure why but invalidateQueries doesn't work for infiniteQuery - investigate/research this
          queryClient.resetQueries({
            queryKey: [QUERY_INFINITE_KEY.LETTERLY_ADMINISTRATOR_ORGANIZATIONS]
          })
          addSuccessToast('Organization created successfully!')
          handleClose()
        },
        onError: (error) => {
          addErrorToast(catchAxiosError(error))
        }
      }
    )
  }

  return handleSubmit
}
