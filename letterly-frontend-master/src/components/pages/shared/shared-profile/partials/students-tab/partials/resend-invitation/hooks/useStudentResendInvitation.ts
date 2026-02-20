import { useToasts } from '@/context/toast-provider'
import { useOrganization } from '@/hooks/useOrganization'
import { useResendInvitationStudent } from '@/services/mutation/useResendInvitationStudent'
import { catchAxiosError } from '@/utils/catch-axios-error'

export const useStudentResendInvitation = ({ studentId }: { studentId: number }) => {
  const { organization } = useOrganization()
  const { addErrorToast, addSuccessToast } = useToasts()
  const resendInvitation = useResendInvitationStudent()

  const handleSubmit = async () => {
    try {
      await resendInvitation.mutateAsync(
        [
          organization,
          {
            studentId
          }
        ],
        {
          onSuccess: () => {
            addSuccessToast('Invitation has been resent')
          },
          onError: () => {
            addErrorToast('Error occurred while resending invitation. Please try again.')
          }
        }
      )
    } catch (error) {
      console.log(`Error: ${catchAxiosError(error)}`)
    }
  }

  return {
    handleSubmit,
    isPending: resendInvitation.isPending,
    isSuccess: resendInvitation.isSuccess,
    isError: resendInvitation.isError
  }
}
