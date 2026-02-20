import { useToasts } from '@/context/toast-provider'
import { QUERY_KEY } from '@/data/tanstack-key'
import { queryClient } from '@/lib/query-client'
import { useDeleteAdminCourse } from '@/services/mutation/useDeleteAdminCourse'

export const useCourseDeletion = ({ onClose }: { onClose?: () => void } = {}) => {
  const { addErrorToast, addSuccessToast } = useToasts()

  const { mutate: removeCourse } = useDeleteAdminCourse({
    onSuccess: () => {
      addSuccessToast('The course was successfully removed.')
      queryClient.invalidateQueries({ queryKey: [QUERY_KEY.ADMIN_COURSES] })
      if (onClose) {
        onClose()
      }
    },
    onError: () => {
      addErrorToast('Something went wrong!')
    }
  })

  return { removeCourse }
}
