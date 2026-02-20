import { useOrganization } from '@/hooks/useOrganization'
import { SubmitHandler } from 'react-hook-form'
import { useToasts } from '@/context/toast-provider'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { AssignParentFormData } from '../types'
import { AdminCreateUserRelationshipDto, AdminStudentDto } from '@/services/LetterlyApi'
import { QUERY_KEY } from '@/data/tanstack-key'
import { queryClient } from '@/lib/query-client'
import { catchAxiosError } from '@/utils/catch-axios-error'
import { useCreateAdminStudentRelationship } from '@/services/mutation/useCreateAdminStudentRelationship'

export const useSubmitAssignParent = () => {
  const { organization } = useOrganization()
  const { addErrorToast, addSuccessToast } = useToasts()
  const { handleClose, dialogData } = useDialogContext<AdminStudentDto>()
  const { id, fullUserName } = dialogData
  const assignParent = useCreateAdminStudentRelationship()

  const handleSubmit: SubmitHandler<AssignParentFormData> = async (formData) => {
    await assignParent.mutateAsync(
      [
        Number(id),
        organization,
        {
          studentId: Number(id),
          parentId: Number(formData.parent.id),
          userLinkType: Number(
            formData.relationship.id
          ) as AdminCreateUserRelationshipDto['userLinkType']
        }
      ],
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: [QUERY_KEY.GET_STUDENTS] })
          addSuccessToast(`Parent has been successfully assigned to ${fullUserName}.`)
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
