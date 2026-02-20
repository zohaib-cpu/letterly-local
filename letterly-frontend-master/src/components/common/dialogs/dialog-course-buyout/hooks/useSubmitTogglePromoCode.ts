import { useRouter } from 'next/navigation'
import { useFormContext, useWatch } from 'react-hook-form'
import { useToasts } from '../../../../../context/toast-provider'
import { QUERY_KEY } from '../../../../../data/tanstack-key'
import { URL_PARAMS } from '../../../../../data/url-params'
import { useOrganization } from '../../../../../hooks/useOrganization'
import { useParentStudentId } from '../../../../../hooks/useParentStudentId'
import { queryClient } from '../../../../../lib/query-client'
import { useApplyPromoCode } from '../../../../../services/mutation/useApplyPromoCode'
import { useRemovePromoCode } from '../../../../../services/mutation/useRemovePromoCode'
import { catchAxiosError } from '../../../../../utils/catch-axios-error'
import { urlParamsHelper } from '../../../../../utils/url-param-helper'
import { FORM_FIELD } from '../consts'

export const useSubmitTogglePromoCode = (suppressIndividualUpdates: boolean = false) => {
  const { organization } = useOrganization()
  const { parentHeaders } = useParentStudentId()
  const { control, resetField } = useFormContext()
  const promoCode = useWatch({
    control,
    name: FORM_FIELD.PROMO_CODE
  })
  const { setError } = useFormContext()

  const applyPromoCode = useApplyPromoCode()
  const removePromoCode = useRemovePromoCode()
  const { addSuccessToast, addErrorToast } = useToasts()
  const router = useRouter()

  const promoCodeParam = [{ name: URL_PARAMS.PROMO_CODE, value: promoCode }]

  const handleSubmit = async (type: 'apply' | 'remove') => {
    if (type === 'apply') {
      await applyPromoCode.mutateAsync(
        [
          organization,
          {
            promoCode: promoCode
          },
          { headers: parentHeaders }
        ],
        {
          onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: [QUERY_KEY.COURSES] })
            queryClient.invalidateQueries({ queryKey: [QUERY_KEY.SHOPPING_CART] })
            if (!suppressIndividualUpdates) {
              addSuccessToast(`Promo code: ${promoCode} activated`)
              urlParamsHelper.updateUrl(promoCodeParam, router, true, {
                navigationType: 'replace',
                scroll: false
              })
            }
          },
          onError: (error) => {
            setError('root', {
              message: catchAxiosError(error)
            })
            throw error
          }
        }
      )
    }

    if (type === 'remove') {
      await removePromoCode.mutateAsync([organization, { headers: parentHeaders }], {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: [QUERY_KEY.COURSES] })
          queryClient.invalidateQueries({ queryKey: [QUERY_KEY.SHOPPING_CART] })
          addSuccessToast(`Promo code removed`)
          promoCode &&
            urlParamsHelper.removeParams(
              [
                {
                  name: URL_PARAMS.PROMO_CODE,
                  value: promoCode
                }
              ],
              router,
              {
                navigationType: 'replace',
                scroll: false
              }
            )
          resetField(FORM_FIELD.PROMO_CODE, {
            defaultValue: ''
          })
        },
        onError: (error) => {
          addErrorToast(catchAxiosError(error))
        }
      })
    }
  }

  return handleSubmit
}
