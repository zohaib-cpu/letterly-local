import { useOrganization } from '@/hooks/useOrganization'
import { CopyRelationFormData } from '../types'
import { SubmitHandler } from 'react-hook-form'
import { useToasts } from '@/context/toast-provider'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { queryClient } from '@/lib/query-client'
import { catchAxiosError } from '@/utils/catch-axios-error'
import { QUERY_KEY } from '@/data/tanstack-key'
import { Option } from '@/components/common/form/components/form-select'
import { useCreateCopyKnowledgePointRelation } from '@/services/mutation/useCreateCopyKnowledgePointRelation'

export const useSubmitCreateCopyKnowledgePointRelation = () => {
  const { organization } = useOrganization()
  const { addErrorToast, addSuccessToast } = useToasts()
  const { handleClose } = useDialogContext()
  const createCopyRelation = useCreateCopyKnowledgePointRelation()

  const handleSubmit: SubmitHandler<CopyRelationFormData> = async (formData) => {
    const { from_assignment, from_class, from_lesson, classes, lessons, assignments } = formData

    await createCopyRelation.mutateAsync(
      [
        organization,
        {
          ...(from_class
            ? {
                fromClassId: from_class.value
              }
            : {}),
          ...(from_lesson
            ? {
                fromLessonId: from_lesson.value
              }
            : {}),
          ...(from_assignment
            ? {
                fromAssignmentId: from_assignment.value
              }
            : {}),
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
            : {})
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
