import { useEffect, useState } from 'react'
import { useParentChildDetails } from '../../../../../../../hooks/useParentChildDetails'
import { useUserProfile } from '../../../../../../../services/query/useUserProfile'
import { catchAxiosError } from '../../../../../../../utils/catch-axios-error'
import { ViewLoadingFieldset } from '../../../../../../common/view-loading/view-loading-fieldset'
import { Address } from './partials/address'
import { BillingAddress } from './partials/billing-address'

export const FieldsetAddressDetails = () => {
  const { parentHeaders, isParentChildScope } = useParentChildDetails()
  const { data, isError, isPending, error } = useUserProfile([
    {
      headers: parentHeaders
    }
  ])
  const [sameAddress, setSameAddress] = useState<boolean>()

  useEffect(() => {
    if (data?.rawData) {
      setSameAddress(data.rawData.sameAsBillingAddress ?? false)
    }
  }, [data?.rawData?.sameAsBillingAddress])

  if (isPending) {
    return <ViewLoadingFieldset />
  }

  if (isError) {
    return catchAxiosError(error)
  }

  return (
    <>
      <Address
        street={data.rawData.address1}
        isSameAsBillingAddress={data.rawData.sameAsBillingAddress}
        isParentChildScope={isParentChildScope}
        setSameAddress={setSameAddress}
        stateProvinceOption={data.stateProvinceOption}
        postalCodeOption={data.postalCodeOption}
        cityOption={data.cityOption}
        countryOption={data.countryOption}
      />
      {!sameAddress && (
        <BillingAddress
          billingCityOption={data.billingCityOption}
          isParentChildScope={isParentChildScope}
          billingStateProvinceOption={data.billingStateProvinceOption}
          billingCountryOption={data.billingCountryOption}
          billingPostalCodeOption={data.billingPostalCodeOption}
          billingStreet={data.rawData.billingAddress1}
        />
      )}
    </>
  )
}
