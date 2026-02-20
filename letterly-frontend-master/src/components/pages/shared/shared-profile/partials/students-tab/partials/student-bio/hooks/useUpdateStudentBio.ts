import { Dispatch, SetStateAction } from 'react'
import { SubmitHandler, UseFormReturn } from 'react-hook-form'
import { useToasts } from '@/context/toast-provider'
import { useOrganization } from '@/hooks/useOrganization'
import { queryClient } from '@/lib/query-client'
import { catchAxiosError } from '@/utils/catch-axios-error'
import { useUpdateParentStudent } from '@/services/mutation/useUpdateParentStudent'
import { QUERY_KEY } from '@/data/tanstack-key'
import { StudentBioFormData } from '../types'

export const useUpdateStudentBio = (
  formReturn: UseFormReturn<StudentBioFormData>,
  setEditMode: Dispatch<SetStateAction<boolean>>,
  studentId: number
) => {
  const updateStudentDetails = useUpdateParentStudent()
  const { addErrorToast, addSuccessToast } = useToasts()
  const { organization } = useOrganization()

  const onSubmit: SubmitHandler<StudentBioFormData> = async (formData) => {
    const { bioDescription } = formData

    try {
      await updateStudentDetails.mutateAsync(
        [
          studentId,
          organization,
          {
            bioDescription: bioDescription
          }
        ],
        {
          onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: [QUERY_KEY.PARENT_STUDENT] })
            addSuccessToast('Student bio has been successfully updated.')
            setEditMode(false)
          },
          onError: (error) => {
            addErrorToast(catchAxiosError(error))
          }
        }
      )
    } catch (error) {
      console.log(`Error: ${catchAxiosError(error)}`)
      formReturn.setError('root', {
        message: catchAxiosError(error)
      })
    }
  }

  return { onSubmit }
}
