import { useOrganization } from '@/hooks/useOrganization'
import { KnowledgePointFormData } from '../types'
import { SubmitHandler } from 'react-hook-form'
import { useToasts } from '@/context/toast-provider'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { queryClient } from '@/lib/query-client'
import { catchAxiosError } from '@/utils/catch-axios-error'
import { QUERY_KEY } from '@/data/tanstack-key'
import { useCreateKnowledgePoint } from '@/services/mutation/useCreateKnowledgePoint'

export const useSubmitCreateKnowledgePoint = () => {
  const { organization } = useOrganization()
  const { addErrorToast, addSuccessToast } = useToasts()
  const { handleClose } = useDialogContext()
  const createKnowledgePoint = useCreateKnowledgePoint()

  const handleSubmit: SubmitHandler<KnowledgePointFormData> = async (formData) => {
    const { name, order, classification } = formData

    await createKnowledgePoint.mutateAsync(
      [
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
          addSuccessToast(`New Knowledge Point has been successfully created.`)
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
