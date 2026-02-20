import { Dispatch, SetStateAction } from 'react'
import { SubmitHandler, UseFormReturn } from 'react-hook-form'
import { catchAxiosError } from '../../../../../../../../utils/catch-axios-error'
import { useUpdateUserProfile } from '../../../../../../../../services/mutation/useUpdateUserProfile'
import { queryClient } from '../../../../../../../../lib/query-client'
import { useToasts } from '../../../../../../../../context/toast-provider'
import { AddressFormData } from '../types'

export const useSubmitUpdateBillingAddress = (
  formReturn: UseFormReturn<AddressFormData>,
  setEditMode: Dispatch<SetStateAction<boolean>>
) => {
  const updateUserProfile = useUpdateUserProfile()
  const { addErrorToast, addSuccessToast } = useToasts()

  const handleSubmit: SubmitHandler<AddressFormData> = async (formData) => {
    const { country, city, street, state_province, postal_code } = formData
    try {
      await updateUserProfile.mutateAsync(
        [
          {
            billingCountry: country.id,
            billingCity: city.id,
            billingStateProvince: state_province.id,
            billingAddress1: street,
            billingPostalCode: postal_code.id
          }
        ],
        {
          onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['user-profile'] })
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
