import { useOrganization } from '@/hooks/useOrganization'
import { SubmitHandler } from 'react-hook-form'
import { useToasts } from '@/context/toast-provider'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { queryClient } from '@/lib/query-client'
import { catchAxiosError } from '@/utils/catch-axios-error'
import { QUERY_KEY } from '@/data/tanstack-key'
import { AdminAssignStudentClassCoachFormData, AdminAssignStudentClassCoachProps } from '../types'
import { useCreateAdminStudentAssignClassCoach } from '@/services/mutation/useCreateAdminStudentAssignClassCoach'

export const useSubmitAssignStudentClassCoach = () => {
  const { organization } = useOrganization()
  const { addErrorToast, addSuccessToast } = useToasts()
  const { handleClose, dialogData } = useDialogContext<AdminAssignStudentClassCoachProps>()
  const { studentId } = dialogData
  const assignClassCoach = useCreateAdminStudentAssignClassCoach()

  const handleSubmit: SubmitHandler<AdminAssignStudentClassCoachFormData> = async (formData) => {
    await assignClassCoach.mutateAsync(
      [
        organization,
        {
          classId: formData.class.value,
          coachId: formData.coach.value,
          studentId: studentId
        }
      ],
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: [QUERY_KEY.GET_STUDENTS] })
          queryClient.invalidateQueries({ queryKey: [QUERY_KEY.ADMIN_STUDENT_ENROLLMENTS] })
          addSuccessToast(
            `Coach has been successfully assigned to Student class (${formData.class.label}).`
          )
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
