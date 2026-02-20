import { useOrganization } from '@/hooks/useOrganization'
import { ProgramFormData } from '../types'
import { SubmitHandler } from 'react-hook-form'
import { useToasts } from '@/context/toast-provider'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { queryClient } from '@/lib/query-client'
import { catchAxiosError } from '@/utils/catch-axios-error'
import { QUERY_KEY } from '@/data/tanstack-key'
import { useCreateAdminProgram } from '@/services/mutation/useCreateAdminProgram'
import { getEnglishLanguageId } from '@/utils/get-english-language-id'

export const useSubmitCreateProgram = () => {
  const { organization } = useOrganization()
  const { addErrorToast, addSuccessToast } = useToasts()
  const { handleClose } = useDialogContext()
  const createProgram = useCreateAdminProgram()

  const handleSubmit: SubmitHandler<ProgramFormData> = async (formData) => {
    const { program_name, subscription, order } = formData

    // Get English language ID (default language) - language field is hidden
    const englishLanguageId = await getEnglishLanguageId()

    await createProgram.mutateAsync(
      [
        organization,
        {
          costUSD: 0, // Hidden field - automatically set to 0
          programName: program_name,
          subscription: subscription,
          order: order,
          ...(englishLanguageId && { languageId: englishLanguageId }) // Hidden field - automatically set to English
          // Subscription date fields are hidden and not mandatory, so we don't include them
        }
      ],
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: [QUERY_KEY.ADMIN_PROGRAMS] })
          addSuccessToast(`New Program has been successfully created.`)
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
