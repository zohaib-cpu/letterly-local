import { UseFormReturn, useWatch } from 'react-hook-form'
import { FORM_FIELD } from '../consts'
import { GuardiansFormData } from '../../../../../../../../../shared/shared-profile/partials/guardians-tab/types'
import { AddressFormData } from '../types'
import { useCountries } from '@/services/query/useCountries'
import { useGetState } from '@/services/query/useGetState'
import { useCities } from '@/services/query/useCities'
import { usePostalCodes } from '@/services/query/usePostalCodes'

type FormData = GuardiansFormData | AddressFormData

export const useAddressSelection = (formReturn: UseFormReturn<FormData>) => {
  const { control } = formReturn

  const currentCountryId = useWatch({
    control,
    name: `${FORM_FIELD.COUNTRY}.id`
  })

  const currentStateProvinceId = useWatch({
    control,
    name: `${FORM_FIELD.STATE_PROVINCE}.id`
  })

  const { data: countriesData } = useCountries([])

  const { data: stateProvincesData } = useGetState([currentCountryId], {
    enabled: Boolean(currentCountryId)
  })

  const { data: citiesData } = useCities([currentCountryId, currentStateProvinceId], {
    enabled: Boolean(currentStateProvinceId)
  })
  const { data: postalCodesData } = usePostalCodes([currentCountryId, currentStateProvinceId], {
    enabled: Boolean(currentStateProvinceId)
  })

  // TODO - Improve type assertion with useWithSchema & temporary solution for emptying values without type errors
  const handleCountryChange = () => {
    // @ts-expect-error Allowed
    formReturn.setValue(FORM_FIELD.STATE_PROVINCE, null)
    // @ts-expect-error Allowed
    formReturn.setValue(FORM_FIELD.CITY, null)
    formReturn.setValue(FORM_FIELD.STREET, '')
    // @ts-expect-error Allowed
    formReturn.setValue(FORM_FIELD.POSTAL_CODE, null)
  }

  const handleStateProvinceChange = () => {
    // @ts-expect-error Allowed
    formReturn.setValue(FORM_FIELD.CITY, null)
    // @ts-expect-error Allowed
    formReturn.setValue(FORM_FIELD.POSTAL_CODE, null)
    formReturn.setValue(FORM_FIELD.STREET, '')
  }

  return {
    countriesData,
    citiesData,
    postalCodesData,
    stateProvincesData,
    handleCountryChange,
    handleStateProvinceChange
  }
}
