import { useToasts } from '@/context/toast-provider'
import { QUERY_KEY } from '@/data/tanstack-key'
import { queryClient } from '@/lib/query-client'
import { useDeleteRubricName } from '@/services/mutation/useDeleteRubricName'
import { RubricNameDto } from '@/services/LetterlyApi'
import { useOrganization } from '@/hooks/useOrganization'

export const useSubmitDeleteRubricName = (props: RubricNameDto) => {
  const { addErrorToast, addSuccessToast } = useToasts()
  const deleteRubricName = useDeleteRubricName()
  const { organization } = useOrganization()

  const handleSubmit = async () => {
    try {
      await deleteRubricName.mutateAsync([String(props.id), organization], {
        onSuccess: () => {
          addSuccessToast(`Rubric ${props.rubricName} has been successfully removed.`)
          queryClient.invalidateQueries({ queryKey: [QUERY_KEY.RUBRIC_NAMES] })
          queryClient.invalidateQueries({ queryKey: [QUERY_KEY.RUBRIC_TYPES] })
        },
        onError: () => {
          addErrorToast(`Error occurred while removing ${props.rubricName}.`)
        }
      })
    } catch (error) {
      console.log('Error: ', error)
    }
  }

  return handleSubmit
}
