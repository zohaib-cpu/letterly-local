import { useOrganization } from '@/hooks/useOrganization'
import { SubmitHandler } from 'react-hook-form'
import { useToasts } from '@/context/toast-provider'
import { queryClient } from '@/lib/query-client'
import { catchAxiosError } from '@/utils/catch-axios-error'
import { QUERY_KEY } from '@/data/tanstack-key'
import { NoteFormData } from '../types'
import { useCreateAdminStudentNote } from '@/services/mutation/useCreateAdminStudentNote'

export const useSubmitAddNote = (studentId: number) => {
  const { organization } = useOrganization()
  const { addErrorToast, addSuccessToast } = useToasts()
  const createStudentNote = useCreateAdminStudentNote()

  const handleSubmit: SubmitHandler<NoteFormData> = async (formData) => {
    await createStudentNote.mutateAsync(
      [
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
          addSuccessToast(`New Note has been successfully created.`)
        },
        onError: (error) => {
          addErrorToast(catchAxiosError(error))
        }
      }
    )
  }

  return handleSubmit
}
