import { Dispatch, SetStateAction } from 'react'
import { SubmitHandler, UseFormReturn } from 'react-hook-form'
import { catchAxiosError } from '../../../../../../../utils/catch-axios-error'
import { useToasts } from '../../../../../../../context/toast-provider'
import { useOrganization } from '../../../../../../../hooks/useOrganization'
import { GuardiansFormData } from '../types'
import { useUpdateAdminUserGuardian } from '@/services/mutation/useUpdateAdminUserGuardian'
import { useStudentId } from '@/hooks/useStudentId'
import { QUERY_KEY } from '@/data/tanstack-key'
import { queryClient } from '@/lib/query-client'

export const useAdminSubmitUpdateGuardians = (
  formReturn: UseFormReturn<GuardiansFormData>,
  setEditMode: Dispatch<SetStateAction<boolean>>
) => {
  const updateUserGuardian = useUpdateAdminUserGuardian()
  const { addErrorToast, addSuccessToast } = useToasts()
  const { studentId } = useStudentId()
  const { organization } = useOrganization()

  const handleSubmit: SubmitHandler<GuardiansFormData> = async (formData) => {
    const {
      guardian_id,
      city,
      phone_number,
      last_name,
      first_name,
      street,
      postal_code,
      country,
      relationship,
      state_province,
      email
    } = formData

    try {
      await updateUserGuardian.mutateAsync(
        [
          studentId,
          Number(guardian_id),
          organization,
          {
            city: city.id,
            country: country.id,
            lastName: last_name,
            firstName: first_name,
            address1: street,
            postalCode: postal_code.id,
            stateProvince: state_province.id,
            userPhone: phone_number,
            userEmail: email,
            relationShipType: relationship.id
          }
        ],
        {
          onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: [QUERY_KEY.USER_GUARDIANS] })
            addSuccessToast('Guardian has been successfully updated.')
            setEditMode(false)
          },
          onError: () => {
            addErrorToast('Error occurred while updating guardian. Please try again.')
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

  return { handleSubmit }
}
