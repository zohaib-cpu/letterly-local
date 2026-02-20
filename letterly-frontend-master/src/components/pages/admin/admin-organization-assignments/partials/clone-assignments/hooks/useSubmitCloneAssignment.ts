import { useOrganization } from '@/hooks/useOrganization'
import { useCloneAdminAssignment } from '@/services/mutation/useCloneAdminAssignment'
import { SubmitHandler } from 'react-hook-form'
import { CloneAssignmentFormData } from '@/components/pages/admin/admin-organization-assignments/partials/clone-assignments/types'
import { catchAxiosError } from '@/utils/catch-axios-error'
import { useToasts } from '@/context/toast-provider'
import { queryClient } from '@/lib/query-client'
import { QUERY_KEY } from '@/data/tanstack-key'
import { Dispatch, SetStateAction } from 'react'

export const useSubmitCloneAssignment = (
  assignmentId: number,
  assignmentName: string,
  setAssignmentUrl: Dispatch<SetStateAction<string | undefined>>
) => {
  const { organization } = useOrganization()
  const cloneAssignment = useCloneAdminAssignment()
  const { addErrorToast, addSuccessToast } = useToasts()

  const handleSubmit: SubmitHandler<CloneAssignmentFormData> = async (formData) => {
    const classTopicId = Number(formData.class_topic.id)
    const classId = Number(formData.class.id)

    await cloneAssignment.mutateAsync(
      [
        organization,
        classId,
        classTopicId,
        {
          assignmentId: Number(assignmentId),
          classTopicId: classTopicId
        }
      ],
      {
        onSuccess: async ({ data }) => {
          await queryClient.invalidateQueries({ queryKey: [QUERY_KEY.ADMIN_ASSIGMENTS] })
          await queryClient.invalidateQueries({ queryKey: [QUERY_KEY.ADMIN_GLOBAL_ASSIGNMENTS] })

          // Specifically invalidate queries for the specific class and classTopic
          await queryClient.invalidateQueries({
            queryKey: [QUERY_KEY.ADMIN_ASSIGMENTS, organization, classId, classTopicId]
          })

          addSuccessToast(`${assignmentName} has been cloned`)
          setAssignmentUrl(String(data.id))
        },
        onError: (error) => {
          addErrorToast(catchAxiosError(error))
        }
      }
    )
  }

  return handleSubmit
}
