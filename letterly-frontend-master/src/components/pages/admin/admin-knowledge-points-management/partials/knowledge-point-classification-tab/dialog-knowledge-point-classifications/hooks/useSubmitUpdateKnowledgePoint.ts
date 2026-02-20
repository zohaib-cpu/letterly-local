import { useOrganization } from '@/hooks/useOrganization'
import { KnowledgePointClassificationFormData } from '../types'
import { SubmitHandler } from 'react-hook-form'
import { useToasts } from '@/context/toast-provider'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { queryClient } from '@/lib/query-client'
import { catchAxiosError } from '@/utils/catch-axios-error'
import { QUERY_INFINITE_KEY, QUERY_KEY } from '@/data/tanstack-key'
import { KnowledgePointDto } from '@/services/LetterlyApi'
import { useUpdateKnowledgePointClassification } from '@/services/mutation/useUpdateKnowledgePointClassification'

export const useSubmitUpdateKnowledgePointClassification = () => {
  const { organization } = useOrganization()
  const { addErrorToast, addSuccessToast } = useToasts()
  const { handleClose, dialogData } = useDialogContext<KnowledgePointDto>()
  const { id } = dialogData
  const updateKnowledgePointClassification = useUpdateKnowledgePointClassification()

  const handleSubmit: SubmitHandler<KnowledgePointClassificationFormData> = async (formData) => {
    const { name, order } = formData

    await updateKnowledgePointClassification.mutateAsync(
      [
        id,
        organization,
        {
          knowledgePointClassificationName: name,
          ...(order !== undefined ? { order: order } : {})
        }
      ],
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: [QUERY_KEY.KNOWLEDGE_POINT_CLASSIFICATIONS] })

          // TODO: not sure why but invalidateQueries doesn't work for infiniteQuery - investigate/research this
          queryClient.resetQueries({
            queryKey: [QUERY_INFINITE_KEY.KNOWLEDGE_POINT_CLASSIFICATIONS]
          })
          addSuccessToast(`Classification has been successfully updated.`)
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
