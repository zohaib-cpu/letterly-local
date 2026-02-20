import { useOrganization } from '@/hooks/useOrganization'
import { useToasts } from '@/context/toast-provider'
import { useReprocessSubmission } from '@/services/mutation/useReprocessSubmission'

const getErrorMessage = (error: any): string => {
  const status = error?.status || error?.response?.status

  switch (status) {
    case 504:
      return 'AI process is taking longer than usual. Please try again in a moment.'

    case 500:
      return 'AI response was invalid and could not be processed. Please try again in a moment.'

    default:
      return 'Operation failed. Please try again in a moment.'
  }
}

export const useEssayReprocessSubmission = (
  id: number,
  assignmentId: number,
  classTopicId: number,
  classId: number,
  studentId: number
) => {
  const reprocessSubmission = useReprocessSubmission()
  const { organization } = useOrganization()
  const { addErrorToast, addSuccessToast } = useToasts()

  const handleSubmit = async () => {
    const result = await reprocessSubmission.mutateAsync(
      [
        id,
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
          addSuccessToast(`AI process has been successfully finished.`)
        },
        onError: (error) => {
          const errorMessage = getErrorMessage(error)
          addErrorToast(errorMessage)
        }
      }
    )

    return result
  }

  return {
    handleSubmit,
    isPending: reprocessSubmission.isPending
  }
}
