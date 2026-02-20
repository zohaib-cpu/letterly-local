import { Dispatch, SetStateAction } from 'react'
import { SubmitHandler, UseFormReturn } from 'react-hook-form'
import { useToasts } from '@/context/toast-provider'
import { useOrganization } from '@/hooks/useOrganization'
import { queryClient } from '@/lib/query-client'
import { catchAxiosError } from '@/utils/catch-axios-error'
import { StudentDetailsFormData } from '../types'
import { useUpdateParentStudent } from '@/services/mutation/useUpdateParentStudent'
import { QUERY_KEY } from '@/data/tanstack-key'
import { useParentStudent } from '@/services/query/useParentStudent'
import { format } from 'date-fns'

export const useUpdateStudentDetails = (
  formReturn: UseFormReturn<StudentDetailsFormData>,
  setEditMode: Dispatch<SetStateAction<boolean>>,
  studentId: number
) => {
  const updateStudentDetails = useUpdateParentStudent()
  const { addErrorToast, addSuccessToast } = useToasts()
  const { organization } = useOrganization()
  const { data } = useParentStudent([Number(studentId), organization])

  const onSubmit: SubmitHandler<StudentDetailsFormData> = async (formData) => {
    const { email, first_name, date_of_birth, last_name, phone_number } = formData

    if (!data?.rawData) {
      throw new Error('Missing student data')
    }

    const currentPhone = data.rawData?.userPhone?.phoneNumber || undefined
    const shouldUpdatePhone = phone_number !== currentPhone && phone_number !== null

    try {
      await updateStudentDetails.mutateAsync(
        [
          studentId,
          organization,
          {
            firstName: first_name,
            lastName: last_name,
            ...(date_of_birth && {
              dateOfBirth: format(date_of_birth as Date, 'yyyy-MM-dd')
            }),
            ...(shouldUpdatePhone && {
              phone: phone_number || undefined
            }),
            ...(email !== data.rawData?.userEmail?.email && {
              email: email
            })
          }
        ],
        {
          onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: [QUERY_KEY.PARENT_STUDENT] })
            addSuccessToast('Student details has been successfully updated.')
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
