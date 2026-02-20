import { useOrganization } from '@/hooks/useOrganization'
import { SubmitHandler } from 'react-hook-form'
import { useToasts } from '@/context/toast-provider'
import { catchAxiosError } from '@/utils/catch-axios-error'
import { useUpdateAdminOrganization } from '@/services/mutation/useUpdateAdminOrganization'
import { ApiKeysOrganizationFormData } from '../types'
import { revalidateOrganizationConfiguration } from '@/actions'
import { revalidateLetterlyAdministratorOrganizations } from '@/actions/letterly-administrator-organizations/revalidateLetterlyAdministratorOrganizations'

export const useUpdateOrganizationApiKeys = ({
  id,
  defaultValues
}: {
  id: string
  defaultValues: {
    openAiKey: string | null
    wordpressApiEnabled: boolean | null
    wordpressApiKey: string | null
    wordpressApiUrl: string | null
    wordpressInApiKey: string | null
    stripeSecretKey: string | null
    stripeWebhookSecret: string | null
    frontendUrl: string | null
  }
}) => {
  const { organization } = useOrganization()
  const { addErrorToast, addSuccessToast } = useToasts()
  const updateOrganization = useUpdateAdminOrganization()

  const handleSubmit: SubmitHandler<ApiKeysOrganizationFormData> = async (formData) => {
    const changedValues: Partial<ApiKeysOrganizationFormData> = {}

    if (formData.openAiKey !== defaultValues.openAiKey) {
      changedValues.openAiKey = formData.openAiKey
    }

    if (formData.wordpressApiEnabled !== defaultValues.wordpressApiEnabled) {
      changedValues.wordpressApiEnabled = formData.wordpressApiEnabled
    }

    if (formData.wordpressApiKey !== defaultValues.wordpressApiKey) {
      changedValues.wordpressApiKey = formData.wordpressApiKey
    }

    if (formData.wordpressApiUrl !== defaultValues.wordpressApiUrl) {
      changedValues.wordpressApiUrl = formData.wordpressApiUrl
    }

    if (formData.wordpressInApiKey !== defaultValues.wordpressInApiKey) {
      changedValues.wordpressInApiKey = formData.wordpressInApiKey
    }

    if (formData.stripeSecretKey !== defaultValues.stripeSecretKey) {
      changedValues.stripeSecretKey = formData.stripeSecretKey
    }

    if (formData.stripeWebhookSecret !== defaultValues.stripeWebhookSecret) {
      changedValues.stripeWebhookSecret = formData.stripeWebhookSecret
    }

    if (formData.frontendUrl !== defaultValues.frontendUrl) {
      changedValues.frontendUrl = formData.frontendUrl
    }

    if (Object.keys(changedValues).length > 0) {
      await updateOrganization.mutateAsync(
        [
          id,
          organization,
          {
            ...changedValues
          }
        ],
        {
          onSuccess: async () => {
            await revalidateOrganizationConfiguration(organization)
            await revalidateLetterlyAdministratorOrganizations(organization)
            addSuccessToast(`Organization API Keys have been successfully updated.`)
          },
          onError: (error) => {
            addErrorToast(catchAxiosError(error))
          }
        }
      )
    } else {
      addSuccessToast('No changes were made to the API Keys.')
    }
  }

  return {
    handleSubmit,
    isSuccess: updateOrganization.isSuccess
  }
}
