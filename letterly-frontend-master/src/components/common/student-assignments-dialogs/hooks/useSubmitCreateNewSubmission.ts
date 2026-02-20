import { useOrganization } from 'hooks/useOrganization'
import { queryClient } from 'lib/query-client'
import { useCreateNewSubmission } from '@/services/mutation/useCreateNewSubmission'
import { useToasts } from '@/context/toast-provider'
import { catchAxiosError } from '@/utils/catch-axios-error'

export const useSubmitCreateNewSubmission = (
  assignmentId: number,
  classTopicId: number,
  classId: number
) => {
  const { organization } = useOrganization()
  const { addErrorToast, addSuccessToast } = useToasts()

  const createNewDraft = useCreateNewSubmission()

  const handleCreateDraft = async () => {
    try {
      await createNewDraft.mutateAsync([organization, classId, classTopicId, assignmentId], {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: ['student-assignments'] })
          queryClient.invalidateQueries({ queryKey: ['student-global-assignments'] })
          queryClient.invalidateQueries({ queryKey: ['submissions-for-assignment'] })
          addSuccessToast(`Submission has been successfully created.`)
        }
      })
    } catch (error) {
      addErrorToast(catchAxiosError(error))
    }
  }

  return { handleCreateDraft, createNewDraft }
}
