import { useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import { useConfirmUserRelation } from '@/services/query/useConfirmUserRelation'
import { useToasts } from '@/context/toast-provider'
import { useOrganization } from '@/hooks/useOrganization'
import { catchAxiosError } from '@/utils/catch-axios-error'

export const useConfirmUserRelationWithToast = () => {
  const { organization } = useOrganization()
  const searchParams = useSearchParams()
  const hash = searchParams.get('hash') as string
  const { addErrorToast, addSuccessToast } = useToasts()

  const { data, isError, isSuccess, error } = useConfirmUserRelation([hash, organization], {
    enabled: !!hash && !!organization
  })

  useEffect(() => {
    if (isSuccess && hash) {
      addSuccessToast('User relationship has been successfully confirmed')
    }
  }, [isSuccess, hash, addSuccessToast])

  useEffect(() => {
    if (isError && hash) {
      addErrorToast(catchAxiosError(error))
    }
  }, [isError, error, hash, addErrorToast])

  return { data, isError, isSuccess }
}
