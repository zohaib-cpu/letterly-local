import { URL_PARAMS } from '../../../../../data/url-params'
import { useOrganization } from '../../../../../hooks/useOrganization'
import { useParentStudentId } from '../../../../../hooks/useParentStudentId'
import { StepSubmitHandler } from '../../../form/multi-step-form/multi-step-form-provider'
import { useCreateProcessPayment } from '../../../../../services/mutation/useCreateProcessPayment'
import { FORM_FIELD } from '../consts'
import { CourseBuyoutFormData } from '../types'
import { catchAxiosError } from '@/utils/catch-axios-error'

export const useSubmitCreateProcessPayment = () => {
  const { organization } = useOrganization()
  const { parentHeaders } = useParentStudentId()
  const createProcessPaymentMutation = useCreateProcessPayment()

  const handleSubmit: StepSubmitHandler<CourseBuyoutFormData> = async (_, stepName, form) => {
    try {
      const currentUrl = window.location.href
      const successUrlObj = new URL(currentUrl)
      successUrlObj.searchParams.delete(URL_PARAMS.PROMO_CODE)

      const processPaymentData = await createProcessPaymentMutation.mutateAsync([
        organization,
        {
          successUrl: `${successUrlObj.toString()}&${URL_PARAMS.STRIPE_TRANSACTION_STATUS}=true`,
          cancelUrl: `${currentUrl}&${URL_PARAMS.STRIPE_TRANSACTION_STATUS}=false`
        },
        {
          headers: parentHeaders
        }
      ])

      // @ts-expect-error Missing types from API
      form?.setValue(FORM_FIELD.STRIPE_LINK, processPaymentData.data.checkout.url)
    } catch (error) {
      form?.setError('root', {
        message: catchAxiosError(error)
      })
      throw error
    }
  }

  return handleSubmit
}
