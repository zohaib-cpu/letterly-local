import { useRouter } from 'next/navigation'
import React from 'react'
import { URL_PARAMS } from '../../../../../data/url-params'
import { urlParamsHelper } from '../../../../../utils/url-param-helper'
import { Button } from '../../../../ui/button'
import { XCircle } from 'lucide-react'
import { useDialogContext } from '../../../form/dialog-form/dialog-provider'
import { useMultiStepForm } from '../../../form/multi-step-form/multi-step-form-provider'

export const StepStripeError: React.FC = () => {
  const { setCurrentStep, form } = useMultiStepForm()
  const { handleClose } = useDialogContext()
  const router = useRouter()
  const stripeTransactionErrorParam = [
    { name: URL_PARAMS.STRIPE_TRANSACTION_STATUS, value: 'false' }
  ]

  const handleTryAgain = () => {
    form.reset()
    setCurrentStep(0)
    urlParamsHelper.removeParams(stripeTransactionErrorParam, router, {
      navigationType: 'replace',
      scroll: false
    })
  }

  const handleModalClose = () => {
    handleClose(stripeTransactionErrorParam)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col items-center justify-center text-center space-y-4 py-6">
        <XCircle className="w-16 h-16 text-others-red" />
        <h2 className="text-2xl font-semibold">Payment Failed</h2>
        <p className="text-gray-600 max-w-sm">
          Unfortunately, there was an error processing your payment. Please try again or contact
          support if the problem persists.
        </p>
      </div>
      <div className="flex justify-between">
        <Button onClick={handleTryAgain}>Try Again</Button>
        <Button onClick={handleModalClose}>Close</Button>
      </div>
    </div>
  )
}
