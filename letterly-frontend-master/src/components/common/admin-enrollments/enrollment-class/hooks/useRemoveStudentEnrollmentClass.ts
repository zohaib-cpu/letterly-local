import { useToasts } from '@/context/toast-provider'
import { QUERY_KEY } from '@/data/tanstack-key'
import { queryClient } from '@/lib/query-client'
import { useRemoveAdminStudentEnrollmentClass } from '@/services/mutation/useRemoveAdminStudentEnrollmentClass'

export const useRemoveStudentEnrollmentClass = () => {
  const { addErrorToast, addSuccessToast } = useToasts()

  const { mutate: removeStudentEnrollmentClassMutation } = useRemoveAdminStudentEnrollmentClass({
    onSuccess: () => {
      addSuccessToast('Class enrollment successfully removed')
      queryClient.invalidateQueries({
        queryKey: [QUERY_KEY.ADMIN_STUDENT_ENROLLMENTS]
      })
      queryClient.invalidateQueries({
        queryKey: [QUERY_KEY.GET_STUDENTS]
      })
    },
    onError: () => {
      addErrorToast('Something went wrong!')
    }
  })

  return { removeStudentEnrollmentClassMutation }
}
