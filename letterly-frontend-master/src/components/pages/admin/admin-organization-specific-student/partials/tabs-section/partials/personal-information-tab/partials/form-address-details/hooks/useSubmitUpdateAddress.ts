import { Dispatch, SetStateAction } from 'react'
import { SubmitHandler, UseFormReturn } from 'react-hook-form'
import { AddressFormData } from '../types'
import { useToasts } from '@/context/toast-provider'
import { useOrganization } from '@/hooks/useOrganization'
import { queryClient } from '@/lib/query-client'
import { catchAxiosError } from '@/utils/catch-axios-error'
import { useUpdateAdminStudentProfile } from '@/services/mutation/useUpdateAdminStudentProfile'
import { QUERY_KEY } from '@/data/tanstack-key'

export const useSubmitUpdateAddress = (
  formReturn: UseFormReturn<AddressFormData>,
  studentId: number,
  setEditMode: Dispatch<SetStateAction<boolean>>
) => {
  const updateStudentProfile = useUpdateAdminStudentProfile()
  const { addErrorToast, addSuccessToast } = useToasts()
  const { organization } = useOrganization()

  const handleSubmit: SubmitHandler<AddressFormData> = async (formData) => {
    const { country, city, same_as_billing_address, street, state_province, postal_code } = formData

    try {
      await updateStudentProfile.mutateAsync(
        [
          studentId,
          organization,
          {
            ...(same_as_billing_address && { sameAsBillingAddress: same_as_billing_address }),
            ...(country?.id && { country: country.id }),
            ...(city?.id && { city: city.id }),
            ...(state_province?.id && { stateProvince: state_province.id }),
            ...(street && { address1: street }),
            ...(postal_code?.id && { postalCode: postal_code.id })
          }
        ],
        {
          onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: [QUERY_KEY.SPECIFIC_STUDENT] })
            addSuccessToast('Student Address has been successfully updated.')
            setEditMode(false)
          },
          onError: () => {
            addErrorToast('Error occurred while updating address. Please try again.')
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
