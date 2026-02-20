import { useOrganization } from '@/hooks/useOrganization'
import { queryClient } from '@/lib/query-client'
import { useSubmitSubmission } from '@/services/mutation/useSubmitSubmission'
import { useUpdateSubmission } from '@/services/mutation/useUpdateSubmission'
import { StudentWorksheetFormData } from '../types'
import { SubmitHandler, UseFormReturn } from 'react-hook-form'
import { catchAxiosError } from '@/utils/catch-axios-error'
import { useToasts } from '@/context/toast-provider'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { SubmissionDto } from '@/services/LetterlyApi'

export const useSubmitStudentWorksheet = (
  formReturn: UseFormReturn<StudentWorksheetFormData>,
  assignmentId: number,
  classTopicId: number,
  classId: number,
  setLocalSubmission: (submission: SubmissionDto) => void
) => {
  const submitStudentWorksheet = useSubmitSubmission()
  const updateStudentWorksheet = useUpdateSubmission()
  const { organization } = useOrganization()
  const { addErrorToast, addSuccessToast } = useToasts()
  const { handleClose } = useDialogContext()

  const handleSubmit: SubmitHandler<StudentWorksheetFormData> = async (formData, event) => {
    const { worksheet } = formData
    const isUpdate =
      event?.nativeEvent instanceof SubmitEvent &&
      (event.nativeEvent.submitter as HTMLElement)?.id === 'update'

    const files = (worksheet.filesToUpload ?? []).filter((file): file is File => file !== undefined)

    try {
      if (isUpdate) {
        const response = await updateStudentWorksheet.mutateAsync(
          [
            organization,
            classId,
            classTopicId,
            assignmentId,
            {
              files,
              filesToRemove: worksheet.filesToRemove
            }
          ],
          {
            onSuccess: (data) => {
              setLocalSubmission(data.data)
              addSuccessToast(`Worksheet has been successfully updated.`)
            },
            onError: (error) => {
              addErrorToast(catchAxiosError(error))
            }
          }
        )

        return response.data
      } else {
        const response = await submitStudentWorksheet.mutateAsync(
          [
            organization,
            classId,
            classTopicId,
            assignmentId,
            {
              files,
              filesToRemove: worksheet.filesToRemove
            }
          ],
          {
            onSuccess: () => {
              queryClient.invalidateQueries({ queryKey: ['student-assignments'] })
              queryClient.invalidateQueries({ queryKey: ['student-global-assignments'] })
              queryClient.invalidateQueries({ queryKey: ['student-class-topics'] })
              addSuccessToast(`Worksheet has been successfully submitted.`)
              handleClose()
            },
            onError: (error) => {
              addErrorToast(catchAxiosError(error))
            }
          }
        )

        return response.data
      }
    } catch (error) {
      formReturn.setError('root.serverError', {
        message: catchAxiosError(error)
      })
      throw error
    }
  }

  return handleSubmit
}
