import { useOrganization } from '@/hooks/useOrganization'
import { useToasts } from '@/context/toast-provider'
import { queryClient } from '@/lib/query-client'
import { catchAxiosError } from '@/utils/catch-axios-error'
import { QUERY_KEY } from '@/data/tanstack-key'
import { NoteFormData } from '../types'
import { useUpdateAdminStudentNote } from '@/services/mutation/useUpdateAdminStudentNote'

export const useSubmitUpdateNote = (studentId: number) => {
  const { organization } = useOrganization()
  const { addErrorToast, addSuccessToast } = useToasts()
  const updateStudentNote = useUpdateAdminStudentNote()

  const handleSubmit = async (noteId: number, formData: NoteFormData) => {
    await updateStudentNote.mutateAsync(
      [
        noteId,
        organization,
        {
          note: formData.content,
          title: formData.title,
          userId: studentId
        }
      ],
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: [QUERY_KEY.STUDENT_NOTES] })
          addSuccessToast('Note has been successfully updated.')
        },
        onError: (error) => {
          addErrorToast(catchAxiosError(error))
        }
      }
    )
  }

  return handleSubmit
}
