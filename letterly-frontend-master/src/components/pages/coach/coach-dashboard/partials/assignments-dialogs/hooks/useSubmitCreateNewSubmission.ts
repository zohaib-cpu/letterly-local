import { useOrganization } from 'hooks/useOrganization'
import { queryClient } from 'lib/query-client'
import { useCreateNewSubmission } from '@/services/mutation/useCreateNewSubmission'
import { useToasts } from '@/context/toast-provider'
import { catchAxiosError } from '@/utils/catch-axios-error'

export const useSubmitCreateNewSubmission = (
  assignmentId: number,
  classId: number,
  classTopicId: number,
  studentId: number
) => {
  const { organization } = useOrganization()
  const { addErrorToast, addSuccessToast } = useToasts()

  const createNewDraft = useCreateNewSubmission()

  const handleCreateDraft = async () => {
    try {
      await createNewDraft.mutateAsync(
        [
          organization,
          classId,
          classTopicId,
          assignmentId,
          {
            studentId: studentId
          }
        ],
        {
          onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['coach-global-assignments'] })
            queryClient.invalidateQueries({ queryKey: ['submissions-for-assignment'] })
            addSuccessToast(`Feedback has been successfully created.`)
          }
        }
      )
    } catch (error) {
      queryClient.invalidateQueries({ queryKey: ['coach-global-assignments'] })
      addErrorToast(catchAxiosError(error))
    }
  }

  return { handleCreateDraft, createNewDraft }
}
