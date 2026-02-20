import { useToasts } from '@/context/toast-provider'
import { QUERY_KEY } from '@/data/tanstack-key'
import { queryClient } from '@/lib/query-client'
import { useDeleteAdminPromoCode } from '@/services/mutation/useDeleteAdminPromoCode'

export const usePromoCodeDeletion = ({ onClose }: { onClose?: () => void } = {}) => {
  const { addErrorToast, addSuccessToast } = useToasts()

  const { mutate: removePromoCode } = useDeleteAdminPromoCode({
    onSuccess: () => {
      addSuccessToast('The promo code was successfully removed.')
      queryClient.invalidateQueries({ queryKey: [QUERY_KEY.ADMIN_PROMO_CODES] })
      if (onClose) {
        onClose()
      }
    },
    onError: () => {
      addErrorToast('Something went wrong!')
    }
  })

  return { removePromoCode }
}
