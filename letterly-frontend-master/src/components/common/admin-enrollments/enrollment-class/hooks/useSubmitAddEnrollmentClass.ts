import { useOrganization } from '@/hooks/useOrganization'
import { SubmitHandler } from 'react-hook-form'
import { useToasts } from '@/context/toast-provider'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { queryClient } from '@/lib/query-client'
import { catchAxiosError } from '@/utils/catch-axios-error'
import { QUERY_INFINITE_KEY, QUERY_KEY } from '@/data/tanstack-key'
import { AddEnrollmentClassFormData } from '../types'
import { useCreateAdminStudentEnrollmentClass } from '@/services/mutation/useCreateAdminStudentEnrollmentClass'

export const useSubmitAddEnrollmentClass = (studentId: number) => {
  const { organization } = useOrganization()
  const { addErrorToast, addSuccessToast } = useToasts()
  const { handleClose } = useDialogContext()
  const addEnrollmentClass = useCreateAdminStudentEnrollmentClass()

  const handleSubmit: SubmitHandler<AddEnrollmentClassFormData> = async (formData) => {
    await addEnrollmentClass.mutateAsync(
      [
        organization,
        {
          studentId: studentId,
          classId: Number(formData.class.value)
        }
      ],
      {
        onSuccess: () => {
          queryClient.invalidateQueries({
            queryKey: [QUERY_KEY.ADMIN_STUDENT_ENROLLMENTS]
          })
          queryClient.invalidateQueries({
            queryKey: [QUERY_INFINITE_KEY.AVAILABLE_USER_CLASSES]
          })
          queryClient.invalidateQueries({
            queryKey: [QUERY_KEY.GET_STUDENTS]
          })
          addSuccessToast('Student added to class successfully')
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
