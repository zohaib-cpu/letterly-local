import { useSearchParams } from 'next/navigation'
import { URL_PARAMS } from '../../../../../data/url-params'

export const useIsPromoCodeApplied = () => {
  const searchParams = useSearchParams()
  const promoCodeInParam = searchParams?.get(URL_PARAMS.PROMO_CODE)

  return { promoCodeInParam }
}
