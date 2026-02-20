import { useOrganization } from '@/hooks/useOrganization'
import { ProgramFormData } from '../types'
import { SubmitHandler } from 'react-hook-form'
import { useToasts } from '@/context/toast-provider'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { queryClient } from '@/lib/query-client'
import { catchAxiosError } from '@/utils/catch-axios-error'
import { QUERY_KEY } from '@/data/tanstack-key'
import { ProgramDto } from '@/services/LetterlyApi'
import { useUpdateAdminProgram } from '@/services/mutation/useUpdateAdminProgram'
import { getEnglishLanguageId } from '@/utils/get-english-language-id'

export const useSubmitUpdateProgram = () => {
  const { organization } = useOrganization()
  const { addErrorToast, addSuccessToast, addInfoToast } = useToasts()
  const { handleClose, dialogData } = useDialogContext<ProgramDto>()
  const { id, programName, subscription, costUSD, language, order } = dialogData
  const updateProgram = useUpdateAdminProgram()

  const handleSubmit: SubmitHandler<ProgramFormData> = async (formData) => {
    // Get English language ID (default language) - language field is hidden
    const englishLanguageId = await getEnglishLanguageId()

    // Build update payload - only include fields that have changed
    // Note: Language, Cost USD, and Subscription dates are hidden
    // For updates, we preserve existing values for hidden fields unless they need to be set
    const updatePayload: any = {
      ...(formData.order !== order ? { order: formData.order } : {}),
      ...(formData.subscription !== subscription ? { subscription: formData.subscription } : {}),
      ...(formData.program_name !== programName ? { programName: formData.program_name } : {})
    }

    // Ensure language is set to English if not already set (hidden field)
    if (englishLanguageId && (!language?.id || language.id !== englishLanguageId)) {
      updatePayload.language = englishLanguageId
    }

    // For costUSD: if it's not set or is null/undefined, set it to 0 (hidden field)
    // Otherwise, preserve existing value
    if (costUSD === undefined || costUSD === null) {
      updatePayload.costUSD = 0
    }

    const hasChanges = Object.keys(updatePayload).length > 0

    if (hasChanges) {
      try {
        await updateProgram.mutateAsync([id, organization, updatePayload], {
          onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: [QUERY_KEY.ADMIN_PROGRAMS] })
            addSuccessToast(`Program has been successfully updated.`)
            handleClose()
          }
        })
      } catch (error) {
        addErrorToast(catchAxiosError(error))
      }
    } else {
      addInfoToast(`No changes detected. Program data remains the same.`)
      handleClose()
    }
  }

  return handleSubmit
}
