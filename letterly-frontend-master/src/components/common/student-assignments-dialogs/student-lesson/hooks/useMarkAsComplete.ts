import { useOrganization } from 'hooks/useOrganization'
import { queryClient } from 'lib/query-client'
import { useToasts } from '@/context/toast-provider'
import { catchAxiosError } from '@/utils/catch-axios-error'
import { useAssignmentMarkAsComplete } from '@/services/mutation/useAssignmentMarkAsComplete'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'

export const useMarkAsComplete = (assignmentId: number, classTopicId: number, classId: number) => {
  const { organization } = useOrganization()
  const { handleClose } = useDialogContext()
  const { addErrorToast, addSuccessToast } = useToasts()

  const markAsComplete = useAssignmentMarkAsComplete()

  const handleMarkAsComplete = async () => {
    try {
      await markAsComplete.mutateAsync([assignmentId, organization, classId, classTopicId], {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: ['student-assignments'] })
          queryClient.invalidateQueries({ queryKey: ['student-global-assignments'] })
          addSuccessToast(`Lesson has been successfully completed.`)
          handleClose()
        }
      })
    } catch (error) {
      addErrorToast(catchAxiosError(error))
    }
  }

  return { handleMarkAsComplete, markAsComplete }
}
