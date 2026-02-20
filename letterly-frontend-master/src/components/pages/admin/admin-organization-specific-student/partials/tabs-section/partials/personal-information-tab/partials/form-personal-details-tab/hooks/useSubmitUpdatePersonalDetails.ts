import { Dispatch, SetStateAction } from 'react'
import { SubmitHandler, UseFormReturn } from 'react-hook-form'
import { catchAxiosError } from 'utils/catch-axios-error'
import { useToasts } from '@/context/toast-provider'
import { useOrganization } from '@/hooks/useOrganization'
import { queryClient } from '@/lib/query-client'
import { PersonalDetailsFormData } from '../types'
import { QUERY_KEY } from '@/data/tanstack-key'
import { useUpdateAdminStudentProfile } from '@/services/mutation/useUpdateAdminStudentProfile'
import { useAdminSpecificStudent } from '@/services/query/useAdminSpecificStudent'

export const useSubmitUpdatePersonalDetails = (
  formReturn: UseFormReturn<PersonalDetailsFormData>,
  studentId: number,
  setEditMode: Dispatch<SetStateAction<boolean>>
) => {
  const { addSuccessToast, addErrorToast } = useToasts()

  const { organization } = useOrganization()
  const { data } = useAdminSpecificStudent([String(studentId), organization])

  const updateStudentProfile = useUpdateAdminStudentProfile()

  const handleSubmit: SubmitHandler<PersonalDetailsFormData> = async (formData) => {
    const { email, first_name, last_name, phone_number, date_of_birth } = formData

    try {
      if (!data) {
        throw new Error('Missing student information data')
      }

      const shouldUpdatePhoneNumber = phone_number !== data.rawData?.userPhone?.phoneNumber
      const shouldUpdateEmail = email !== data.rawData?.userEmail?.email

      await updateStudentProfile.mutateAsync([
        studentId,
        organization,
        {
          firstName: first_name,
          lastName: last_name,
          dateOfBirth: date_of_birth as string,
          ...(shouldUpdateEmail && { email: email }),
          ...(shouldUpdatePhoneNumber && { phoneNumber: phone_number })
        }
      ])

      setEditMode(false)
      addSuccessToast('Student Personal details has been updated successfully.')
      await queryClient.invalidateQueries({ queryKey: [QUERY_KEY.SPECIFIC_STUDENT] })
    } catch (error) {
      addErrorToast(catchAxiosError(error))
      formReturn.setError('root', {
        message: catchAxiosError(error)
      })
      console.log(`Error: ${catchAxiosError(error)}`)
    }
  }

  return { onSubmit: handleSubmit }
}
