import { useQueryClient } from '@tanstack/react-query'
import { useToasts } from '../../../../../context/toast-provider'
import { catchAxiosError } from '../../../../../utils/catch-axios-error'
import { useOrganization } from '../../../../../hooks/useOrganization'
import { useAssignmentReset } from '../../../../../services/mutation/useAssignmentReset'

export const useResetAssignment = (
  assignmentId: number,
  classId: number,
  classTopicId: number,
  studentId: number
) => {
  const queryClient = useQueryClient()
  const { organization } = useOrganization()
  const { addErrorToast, addSuccessToast } = useToasts()
  const reset = useAssignmentReset()

  const handleAssignmentReset = async () => {
    try {
      await reset.mutateAsync(
        [
          assignmentId,
          organization,
          classId,
          classTopicId,
          {
            studentId
          }
        ],
        {
          onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['coach-global-assignments'] })
            addSuccessToast('You have successfully Reset Assignment')
          },
          onError: (error) => {
            addErrorToast(catchAxiosError(error))
          }
        }
      )
    } catch (error) {
      console.error('Error handling reset assignment:', error)
      addErrorToast(catchAxiosError(error))
    }
  }

  return { handleAssignmentReset }
}
