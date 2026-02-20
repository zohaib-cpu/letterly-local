import { Dispatch, SetStateAction } from 'react'
import { SubmitHandler, UseFormReturn } from 'react-hook-form'
import { catchAxiosError } from '../../../../../../../../utils/catch-axios-error'
import { useToasts } from '../../../../../../../../context/toast-provider'
import { queryClient } from '../../../../../../../../lib/query-client'
import { useUpdateUserEmail } from '../../../../../../../../services/mutation/useUpdateUserEmail'
import { useUpdateUserPassword } from '../../../../../../../../services/mutation/useUpdateUserPassword'
import { useUpdateUserPhone } from '../../../../../../../../services/mutation/useUpdateUserPhone'
import { useUpdateUserProfile } from '../../../../../../../../services/mutation/useUpdateUserProfile'
import { useUserProfile } from '../../../../../../../../services/query/useUserProfile'
import { PersonalDetailsFormData } from '../types'
import { format } from 'date-fns'

export const useSubmitUpdatePersonalDetails = (
  formReturn: UseFormReturn<PersonalDetailsFormData>,
  setEditMode: Dispatch<SetStateAction<boolean>>,
  setIsChangePasswordVisible: Dispatch<SetStateAction<boolean>>
) => {
  const { addSuccessToast, addErrorToast } = useToasts()

  const { data } = useUserProfile([])

  const updateUserProfile = useUpdateUserProfile()
  const updateUserPhoneNumber = useUpdateUserPhone()
  const updateUserPassword = useUpdateUserPassword()
  const updateUserEmail = useUpdateUserEmail()

  const handleSubmit: SubmitHandler<PersonalDetailsFormData> = async (formData) => {
    const {
      email,
      old_password,
      new_password,
      first_name,
      last_name,
      phone_number,
      date_of_birth
    } = formData

    try {
      if (!data) {
        throw new Error('Missing user profile data')
      }

      const shouldUpdatePhoneNumber = phone_number !== data.rawData?.userPhone?.phoneNumber
      const shouldUpdateEmail = email !== data.rawData?.userEmail?.email
      const shouldUpdatePassword = new_password && old_password

      if (shouldUpdatePhoneNumber && phone_number) {
        await updateUserPhoneNumber.mutateAsync([
          {
            newPhoneNumber: phone_number
          }
        ])
      }

      if (shouldUpdateEmail) {
        await updateUserEmail.mutateAsync([
          {
            newEmail: email
          }
        ])
      }

      if (shouldUpdatePassword) {
        await updateUserPassword.mutateAsync([
          {
            newPassword: new_password,
            oldPassword: old_password
          }
        ])
      }

      await updateUserProfile.mutateAsync([
        {
          firstName: first_name,
          lastName: last_name,
          dateOfBirth: format(date_of_birth as Date, 'yyyy-MM-dd')
        }
      ])

      setEditMode(false)
      setIsChangePasswordVisible(false)
      addSuccessToast('Personal details has been updated successfully.')
      await queryClient.invalidateQueries({ queryKey: ['user-profile'] })
    } catch (error) {
      addErrorToast('Error occurred while updating personal details. Please try again.')
      formReturn.setError('root', {
        message: catchAxiosError(error)
      })
      console.log(`Error: ${catchAxiosError(error)}`)
    }
  }

  return { onSubmit: handleSubmit }
}
