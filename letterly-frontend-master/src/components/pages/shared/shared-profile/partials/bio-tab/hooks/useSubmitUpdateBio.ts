import { Dispatch, SetStateAction } from 'react'
import { SubmitHandler, UseFormReturn } from 'react-hook-form'
import { catchAxiosError } from '../../../../../../../utils/catch-axios-error'
import { useUpdateUserProfile } from '../../../../../../../services/mutation/useUpdateUserProfile'
import { queryClient } from '../../../../../../../lib/query-client'
import { useToasts } from '../../../../../../../context/toast-provider'
import { BioFormData } from '../types'

export const useSubmitUpdateBio = (
  formReturn: UseFormReturn<BioFormData>,
  setEditMode: Dispatch<SetStateAction<boolean>>
) => {
  const updateUserProfile = useUpdateUserProfile()
  const { addErrorToast, addSuccessToast } = useToasts()

  const onSubmit: SubmitHandler<BioFormData> = async (formData) => {
    const { bioDescription } = formData
    try {
      await updateUserProfile.mutateAsync(
        [
          {
            bioDescription: bioDescription
          }
        ],
        {
          onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['user-profile'] })
            addSuccessToast('Bio has been successfully updated.')
            setEditMode(false)
          },
          onError: () => {
            addErrorToast('Error occurred while updating bio. Please try again.')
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
