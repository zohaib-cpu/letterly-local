import React from 'react'
import { URL_PARAMS } from '../../../../../data/url-params'
import { Button } from '../../../../ui/button'
import { useDialogContext } from '../../../form/dialog-form/dialog-provider'
import { CheckCircle } from 'lucide-react'

export const StepStripeSuccess: React.FC = () => {
  const { handleClose } = useDialogContext()

  const handleModalClose = () => {
    handleClose([{ name: URL_PARAMS.STRIPE_TRANSACTION_STATUS, value: 'true' }])
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col items-center justify-center text-center space-y-4 py-6">
        <CheckCircle className="w-16 h-16 text-primary" />
        <h2 className="text-2xl font-semibold">Payment Successful!</h2>
        <p className="text-gray-600 max-w-sm">
          Thank you for your purchase. You will receive a confirmation email shortly with all the
          details.
        </p>
      </div>
      <div className="flex justify-end">
        <Button onClick={handleModalClose}>Close</Button>
      </div>
    </div>
  )
}
