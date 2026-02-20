import { useState, useEffect } from 'react'
import { Address } from './partials/address'
import { BillingAddress } from './partials/billing-address'
import { useAdminSpecificStudent } from '@/services/query/useAdminSpecificStudent'
import { useStudentId } from '@/hooks/useStudentId'
import { useOrganization } from '@/hooks/useOrganization'

export const FormAddressDetails = () => {
  const { organization } = useOrganization()
  const { studentId } = useStudentId()
  const { data } = useAdminSpecificStudent([String(studentId), organization])

  const [sameAddress, setSameAddress] = useState(false)

  // TODO: improve this? - without useEffect there is issue with async update state (at start it is undefined)
  useEffect(() => {
    if (data?.rawData.sameAsBillingAddress !== undefined) {
      setSameAddress(data.rawData.sameAsBillingAddress)
    }
  }, [data?.rawData.sameAsBillingAddress])

  return (
    <>
      <Address setSameAddress={setSameAddress} />
      {!sameAddress && <BillingAddress />}
    </>
  )
}
