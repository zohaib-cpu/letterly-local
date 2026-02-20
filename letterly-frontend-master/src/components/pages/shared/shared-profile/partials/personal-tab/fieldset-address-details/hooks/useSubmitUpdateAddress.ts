import { Dispatch, SetStateAction } from 'react'
import { SubmitHandler, UseFormReturn } from 'react-hook-form'
import { catchAxiosError } from '../../../../../../../../utils/catch-axios-error'
import { useUpdateUserProfile } from '../../../../../../../../services/mutation/useUpdateUserProfile'
import { queryClient } from '../../../../../../../../lib/query-client'
import { useToasts } from '../../../../../../../../context/toast-provider'
import { AddressFormData } from '../types'
import { QUERY_KEY } from '@/data/tanstack-key'

export const useSubmitUpdateAddress = (
  formReturn: UseFormReturn<AddressFormData>,
  setEditMode: Dispatch<SetStateAction<boolean>>
) => {
  const updateUserProfile = useUpdateUserProfile()
  const { addErrorToast, addSuccessToast } = useToasts()

  const handleSubmit: SubmitHandler<AddressFormData> = async (formData) => {
    const { country, city, same_as_billing_address, street, state_province, postal_code } = formData
    try {
      await updateUserProfile.mutateAsync(
        [
          {
            sameAsBillingAddress: same_as_billing_address,
            country: country.id,
            city: city.id,
            stateProvince: state_province.id,
            address1: street,
            postalCode: postal_code.id
          }
        ],
        {
          onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: [QUERY_KEY.USER_PROFILE] })
            addSuccessToast('Address has been successfully updated.')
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

  return { handleSubmit }
}
