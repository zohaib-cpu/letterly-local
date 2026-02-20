import { useOrganization } from '../../../../../../../hooks/useOrganization'
import { queryClient } from '../../../../../../../lib/query-client'
import { UseFormReturn } from 'react-hook-form'
import { catchAxiosError } from '../../../../../../../utils/catch-axios-error'
import { useToasts } from '../../../../../../../context/toast-provider'
import { UpdateAssignmentFormData } from '../types'
import { useAssignmentUploadFiles } from '../../../../../../../services/mutation/useAssignmentUploadFiles'
import { useDialogContext } from '../../../../../../common/form/dialog-form/dialog-provider'

export const useUpdateAssignment = (
  formReturn: UseFormReturn<UpdateAssignmentFormData>,
  assignmentId: number,
  classId: number,
  classTopicId: number
) => {
  const updateAssignment = useAssignmentUploadFiles()
  const { organization } = useOrganization()
  const { addErrorToast, addSuccessToast } = useToasts()
  const { handleClose } = useDialogContext()

  const handleSubmit = async (formData: UpdateAssignmentFormData) => {
    const { assignmentFiles } = formData

    const files = (assignmentFiles?.filesToUpload ?? []).filter(
      (file): file is File => file !== undefined
    )

    try {
      await updateAssignment.mutateAsync(
        [
          assignmentId,
          organization,
          classId,
          classTopicId,
          {
            files: files
          }
        ],
        {
          onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['coach-distinct-assignments'] })
            queryClient.invalidateQueries({ queryKey: ['coach-global-assignments'] })
            addSuccessToast(`Worksheet has been successfully updated.`)
            handleClose()
          },
          onError: (error) => {
            addErrorToast(catchAxiosError(error))
          }
        }
      )
    } catch (error) {
      formReturn.setError('root.serverError', {
        message: catchAxiosError(error)
      })
    }
  }

  return handleSubmit
}
