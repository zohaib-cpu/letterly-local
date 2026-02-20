import { useOrganization } from '@/hooks/useOrganization'
import { PromoCodeFormData } from '../types'
import { SubmitHandler } from 'react-hook-form'
import { useToasts } from '@/context/toast-provider'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { queryClient } from '@/lib/query-client'
import { catchAxiosError } from '@/utils/catch-axios-error'
import { QUERY_KEY } from '@/data/tanstack-key'
import { useCreateAdminPromoCode } from '@/services/mutation/useCreateAdminPromoCode'

export const useSubmitCreatePromoCode = () => {
  const { organization } = useOrganization()
  const { addErrorToast, addSuccessToast } = useToasts()
  const { handleClose } = useDialogContext()
  const createPromoCode = useCreateAdminPromoCode()

  const handleSubmit: SubmitHandler<PromoCodeFormData> = async (formData) => {
    const now = new Date()

    await createPromoCode.mutateAsync(
      [
        organization,
        {
          active: formData.active,
          discountPercentage: formData.discountPercentage,
          discountValue: formData.discountValue,
          promoCode: formData.promoCode,
          validStartDate: formData.validStartDate
            ? formData.validStartDate.toISOString()
            : now.toISOString(),
          ...(formData.validEndDate && { validEndDate: formData.validEndDate.toISOString() }),
          ...(formData.course?.value && { course: formData.course.value })
        }
      ],
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: [QUERY_KEY.ADMIN_PROMO_CODES] })
          addSuccessToast(`New Promo Code has been successfully created.`)
          handleClose()
        },
        onError: (error) => {
          addErrorToast(catchAxiosError(error))
        }
      }
    )
  }

  return handleSubmit
}
