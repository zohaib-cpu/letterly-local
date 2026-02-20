import { useOrganization } from '@/hooks/useOrganization'
import { KnowledgePointFormData } from '../types'
import { SubmitHandler } from 'react-hook-form'
import { useToasts } from '@/context/toast-provider'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { queryClient } from '@/lib/query-client'
import { catchAxiosError } from '@/utils/catch-axios-error'
import { QUERY_KEY } from '@/data/tanstack-key'
import { KnowledgePointDto } from '@/services/LetterlyApi'
import { useUpdateKnowledgePoint } from '@/services/mutation/useUpdateKnowledgePoint'

export const useSubmitUpdateKnowledgePoint = () => {
  const { organization } = useOrganization()
  const { addErrorToast, addSuccessToast } = useToasts()
  const { handleClose, dialogData } = useDialogContext<KnowledgePointDto>()
  const { id } = dialogData
  const updateKnowledgePoint = useUpdateKnowledgePoint()

  const handleSubmit: SubmitHandler<KnowledgePointFormData> = async (formData) => {
    const { name, order, classification } = formData

    await updateKnowledgePoint.mutateAsync(
      [
        id,
        organization,
        {
          knowledgePointName: name,
          knowledgePointClassificationId: classification.value,
          ...(order !== undefined ? { order: order } : {})
        }
      ],
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: [QUERY_KEY.KNOWLEDGE_POINTS] })
          addSuccessToast(`Knowledge Point has been successfully updated.`)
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
