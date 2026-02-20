import { useToasts } from '@/context/toast-provider'
import { QUERY_KEY } from '@/data/tanstack-key'
import { queryClient } from '@/lib/query-client'
import { RubricTypeDto } from '@/services/LetterlyApi'
import { useOrganization } from '@/hooks/useOrganization'
import { useDeleteRubricType } from '@/services/mutation/useDeleteRubricType'

export const useSubmitDeleteRubricType = (props: RubricTypeDto) => {
  const { addErrorToast, addSuccessToast } = useToasts()
  const deleteRubricType = useDeleteRubricType()
  const { organization } = useOrganization()

  const handleSubmit = async () => {
    try {
      await deleteRubricType.mutateAsync([String(props.id), organization], {
        onSuccess: () => {
          addSuccessToast(`Rubric ${props.rubricType} has been successfully removed.`)
          queryClient.invalidateQueries({ queryKey: [QUERY_KEY.RUBRIC_TYPES] })
          queryClient.invalidateQueries({ queryKey: [QUERY_KEY.RUBRIC_NAMES] })
        },
        onError: () => {
          addErrorToast(`Error occurred while removing ${props.rubricType}.`)
        }
      })
    } catch (error) {
      console.log('Error: ', error)
    }
  }

  return handleSubmit
}
