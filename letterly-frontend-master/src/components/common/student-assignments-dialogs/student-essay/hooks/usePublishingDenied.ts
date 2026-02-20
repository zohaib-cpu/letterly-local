import { useSubmissionPublishingDenied } from '@/services/mutation/useSubmissionPublishingDenied'
import { useToasts } from '@/context/toast-provider'
import { catchAxiosError } from 'utils/catch-axios-error'
import { useOrganization } from '@/hooks/useOrganization'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'

export const usePublishingDenied = (
  submissionId: number,
  assignmentId: number,
  classId: number,
  classTopicId: number,
  isEvaluatorMode: boolean = false
) => {
  const { organization } = useOrganization()
  const { addErrorToast, addSuccessToast } = useToasts()
  const { handleClose } = useDialogContext()
  const publishingDenied = useSubmissionPublishingDenied()

  const handlePublishingDecision = async (isPublishingDenied: boolean) => {
    try {
      await publishingDenied.mutateAsync(
        [
          submissionId,
          organization,
          classId,
          classTopicId,
          assignmentId,
          {
            isPublishingDenied
          }
        ],
        {
          onSuccess: () => {
            handleClose()
            addSuccessToast(
              isPublishingDenied
                ? isEvaluatorMode
                  ? 'Publishing permission has been denied for this student work.'
                  : 'You have successfully denied publishing your work.'
                : isEvaluatorMode
                  ? 'Publishing permission has been granted for this student work.'
                  : 'You have successfully agreed to publish your work.'
            )
          },
          onError: (error) => {
            addErrorToast(catchAxiosError(error))
          }
        }
      )
    } catch (error) {
      console.error('Error handling publishing decision:', error)
      addErrorToast(catchAxiosError(error))
    }
  }

  const handleDisagree = () => handlePublishingDecision(true)
  const handleAgree = () => handlePublishingDecision(false)

  return { handleDisagree, handleAgree, publishingDenied }
}
