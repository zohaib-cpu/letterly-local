import { useToasts } from '@/context/toast-provider'
import { QUERY_KEY } from '@/data/tanstack-key'
import { queryClient } from '@/lib/query-client'
import { useDeleteAdminStudentNote } from '@/services/mutation/useDeleteAdminStudentNote'

export const useStudentNoteDeletion = () => {
  const { addErrorToast, addSuccessToast } = useToasts()

  const { mutate: deleteStudentNoteMutation } = useDeleteAdminStudentNote({
    onSuccess: () => {
      addSuccessToast(`The note was successfully removed.`)
      queryClient.invalidateQueries({ queryKey: [QUERY_KEY.STUDENT_NOTES] })
    },
    onError: () => {
      addErrorToast('Something went wrong!')
    }
  })

  return { deleteStudentNoteMutation }
}
