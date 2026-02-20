import { useOrganization } from '@/hooks/useOrganization'
import { KnowledgePointOwnerFormData } from '../types'
import { SubmitHandler } from 'react-hook-form'
import { useToasts } from '@/context/toast-provider'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { queryClient } from '@/lib/query-client'
import { catchAxiosError } from '@/utils/catch-axios-error'
import { QUERY_KEY } from '@/data/tanstack-key'
import { useCreateKnowledgePointOwner } from '@/services/mutation/useCreateKnowledgePointOwner'
import { Option } from '@/components/common/form/components/form-select'

export const useSubmitCreateKnowledgePointRelation = () => {
  const { organization } = useOrganization()
  const { addErrorToast, addSuccessToast } = useToasts()
  const { handleClose } = useDialogContext()
  const createRelation = useCreateKnowledgePointOwner()

  const handleSubmit: SubmitHandler<KnowledgePointOwnerFormData> = async (formData) => {
    const { order, knowledge_point, classes, lessons, assignments } = formData

    await createRelation.mutateAsync(
      [
        organization,
        {
          knowledgePointId: knowledge_point.value,
          ...(classes
            ? {
                classIds: classes
                  .filter((item): item is Option<number> => item !== undefined && item !== null)
                  .map((item) => item.value)
              }
            : {}),
          ...(lessons
            ? {
                lessonIds: lessons
                  .filter((item): item is Option<number> => item !== undefined && item !== null)
                  .map((item) => item.value)
              }
            : {}),
          ...(assignments
            ? {
                assignmentIds: assignments
                  .filter((item): item is Option<number> => item !== undefined && item !== null)
                  .map((item) => item.value)
              }
            : {}),
          ...(order !== undefined ? { order } : {})
        }
      ],
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: [QUERY_KEY.KNOWLEDGE_POINT_OWNERS] })
          addSuccessToast(`New Relation has been successfully created.`)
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
