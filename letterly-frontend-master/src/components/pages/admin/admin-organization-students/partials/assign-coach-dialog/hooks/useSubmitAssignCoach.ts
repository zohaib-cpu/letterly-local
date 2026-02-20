import { useOrganization } from '@/hooks/useOrganization'
import { SubmitHandler } from 'react-hook-form'
import { useToasts } from '@/context/toast-provider'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { queryClient } from '@/lib/query-client'
import { catchAxiosError } from '@/utils/catch-axios-error'
import { QUERY_KEY } from '@/data/tanstack-key'
import { AssignCoachFormData } from '../types'
import { useCreateAdminStudentAssignCoach } from '@/services/mutation/useCreateAdminStudentAssignCoach'
import { AdminStudentDto } from '@/services/LetterlyApi'

export const useSubmitAssignCoach = () => {
  const { organization } = useOrganization()
  const { addErrorToast, addSuccessToast } = useToasts()
  const { handleClose, dialogData } = useDialogContext<AdminStudentDto>()
  const { id, fullUserName } = dialogData
  const assignCoach = useCreateAdminStudentAssignCoach()

  const handleSubmit: SubmitHandler<AssignCoachFormData> = async (formData) => {
    await assignCoach.mutateAsync(
      [
        organization,
        {
          studentId: id,
          coachId: Number(formData.coach.id)
        }
      ],
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: [QUERY_KEY.GET_STUDENTS] })
          queryClient.invalidateQueries({ queryKey: [QUERY_KEY.ADMIN_STUDENT_ENROLLMENTS] })
          addSuccessToast(`Coach has been successfully assigned to ${fullUserName}.`)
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
