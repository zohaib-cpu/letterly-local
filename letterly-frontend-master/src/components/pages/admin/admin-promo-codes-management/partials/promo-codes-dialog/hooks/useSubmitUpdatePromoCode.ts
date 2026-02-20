import { useOrganization } from '@/hooks/useOrganization'
import { PromoCodeFormData } from '../types'
import { SubmitHandler } from 'react-hook-form'
import { useToasts } from '@/context/toast-provider'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { queryClient } from '@/lib/query-client'
import { catchAxiosError } from '@/utils/catch-axios-error'
import { QUERY_KEY } from '@/data/tanstack-key'
import { useUpdateAdminPromoCode } from '@/services/mutation/useUpdateAdminPromoCode'
import { PromoCodeExtendedDto } from '@/services/LetterlyApi'

export const useSubmitUpdatePromoCode = () => {
  const { organization } = useOrganization()
  const { addErrorToast, addSuccessToast, addInfoToast } = useToasts()
  const { handleClose, dialogData } = useDialogContext<PromoCodeExtendedDto>()
  const {
    id,
    promoCode,
    discountPercentage,
    discountValue,
    validEndDate,
    validStartDate,
    course,
    active
  } = dialogData
  const createPromoCode = useUpdateAdminPromoCode()

  const handleSubmit: SubmitHandler<PromoCodeFormData> = async (formData) => {
    const normalizeValue = (value: any) => (value === undefined ? null : value)

    const formDiscountValue = normalizeValue(formData.discountValue)
    const formDiscountPercentage = normalizeValue(formData.discountPercentage)
    const initialDiscountValue = normalizeValue(discountValue)
    const initialDiscountPercentage = normalizeValue(discountPercentage)

    const updatePayload = {
      ...(formData.active !== active ? { active: formData.active } : {}),
      ...(formDiscountPercentage !== initialDiscountPercentage
        ? { discountPercentage: formData.discountPercentage || null }
        : {}),
      ...(formDiscountValue !== initialDiscountValue
        ? { discountValue: formData.discountValue || null }
        : {}),
      ...(formData.promoCode !== promoCode ? { promoCode: formData.promoCode } : {}),
      ...(formData.validStartDate && formData.validStartDate.toISOString() !== validStartDate
        ? { validStartDate: formData.validStartDate.toISOString() }
        : {}),
      ...(formData.validEndDate && formData.validEndDate.toISOString() !== validEndDate
        ? { validEndDate: formData.validEndDate.toISOString() }
        : {}),
      ...((formData.course?.value || null) !== (course?.id || null)
        ? { course: formData.course?.value || null }
        : {})
    }

    const hasChanges = Object.keys(updatePayload).length > 0

    if (hasChanges) {
      try {
        await createPromoCode.mutateAsync([id, organization, updatePayload], {
          onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: [QUERY_KEY.ADMIN_PROMO_CODES] })
            addSuccessToast(`Promo Code has been successfully updated.`)
            handleClose()
          }
        })
      } catch (error) {
        addErrorToast(catchAxiosError(error))
      }
    } else {
      addInfoToast(`No changes detected. Promo Code data remains the same.`)
      handleClose()
    }
  }

  return handleSubmit
}
