import { useToasts } from '@/context/toast-provider'
import { QUERY_KEY } from '@/data/tanstack-key'
import { URL_PARAMS } from '@/data/url-params'
import { queryClient } from '@/lib/query-client'
import { useRemoveClassTopic } from '@/services/mutation/useRemoveClassTopic'
import { urlParamsHelper } from '@/utils/url-param-helper'
import { useRouter } from 'next/navigation'

export const useClassTopicDeletion = ({ onClose }: { onClose?: () => void } = {}) => {
  const { addErrorToast, addSuccessToast } = useToasts()
  const router = useRouter()

  const { mutate: removeClassTopicMutation } = useRemoveClassTopic({
    onSuccess: async () => {
      addSuccessToast('The class topic was successfully removed.')
      if (onClose) {
        onClose()
      }
      await queryClient.invalidateQueries({
        queryKey: [QUERY_KEY.CLASS_TOPICS],
        refetchType: 'active'
      })
      await queryClient.invalidateQueries({ queryKey: [QUERY_KEY.ADMIN_ORGANIZATION_CLASS_TOPICS] })

      urlParamsHelper.removeParams([{ name: URL_PARAMS.CLASS_TOPIC_ID, value: '' }], router, {
        navigationType: 'replace',
        scroll: false
      })
    },
    onError: () => {
      addErrorToast('Something went wrong!')
    }
  })

  return { removeClassTopicMutation }
}
