import { useOrganization } from '@/hooks/useOrganization'
import { KnowledgePointClassificationFormData } from '../types'
import { SubmitHandler } from 'react-hook-form'
import { useToasts } from '@/context/toast-provider'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { queryClient } from '@/lib/query-client'
import { catchAxiosError } from '@/utils/catch-axios-error'
import { QUERY_INFINITE_KEY, QUERY_KEY } from '@/data/tanstack-key'
import { useCreateKnowledgePointClassification } from '@/services/mutation/useCreateKnowledgePointClassification'

export const useSubmitCreateKnowledgePointClassification = () => {
  const { organization } = useOrganization()
  const { addErrorToast, addSuccessToast } = useToasts()
  const { handleClose } = useDialogContext()
  const createKnowledgePointClassification = useCreateKnowledgePointClassification()

  const handleSubmit: SubmitHandler<KnowledgePointClassificationFormData> = async (formData) => {
    const { name, order } = formData

    await createKnowledgePointClassification.mutateAsync(
      [
        organization,
        {
          knowledgePointClassificationName: name,
          ...(order !== undefined ? { order: order } : {})
        }
      ],
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: [QUERY_KEY.KNOWLEDGE_POINT_CLASSIFICATIONS] })
          queryClient.resetQueries({
            queryKey: [QUERY_INFINITE_KEY.KNOWLEDGE_POINT_CLASSIFICATIONS]
          })
          addSuccessToast(`New classification has been successfully created.`)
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
