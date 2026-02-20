import { useSearchParams } from 'next/navigation'
import { URL_PARAMS } from '../../../../../data/url-params'

export const useIsBillingsFinalized = () => {
  const searchParams = useSearchParams()
  const stripePaymentInformation = searchParams?.get(URL_PARAMS.STRIPE_TRANSACTION_STATUS)

  const formStep =
    stripePaymentInformation === 'true' ? 2 : stripePaymentInformation === 'false' ? 3 : 0

  return {
    formStep
  }
}
