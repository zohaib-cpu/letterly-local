'use client'

import { useSearchParams } from 'next/navigation'
import { useEffect } from 'react'
import { QUERY_KEY } from '../../../../../data/tanstack-key'
import { queryClient } from '../../../../../lib/query-client'
import { useConfirmEmail } from '../../../../../services/mutation/useConfirmEmail'
import { useConfirmPhone } from '../../../../../services/mutation/useConfirmPhone'
import { URL_PARAMS } from '@/data/url-params'

export const useSubmitConfirmUserEmailOrPhone = (
  isVerified: boolean | null | undefined,
  type: 'EMAIL' | 'PHONE'
) => {
  const confirmEmail = useConfirmEmail()
  const confirmPhone = useConfirmPhone()
  const searchParams = useSearchParams()
  const confirmationCode = searchParams.get(URL_PARAMS.CONFIRMATION_CODE)
  const confirmationType = searchParams.get(URL_PARAMS.CONFIRMATION_CODE_TYPE)

  useEffect(() => {
    if (type === 'EMAIL' && confirmationType === 'email') {
      if (confirmationCode && !isVerified) {
        confirmEmail.mutate(
          [
            {
              confirmationCode
            }
          ],
          {
            onSuccess: () => {
              queryClient.invalidateQueries({ queryKey: [QUERY_KEY.USER_PROFILE] })
            },
            onError: (error) => {
              console.error('Email verification failed:', error)
            }
          }
        )
      }
    }

    if (type === 'PHONE' && confirmationType === 'phone') {
      if (confirmationCode && !isVerified) {
        confirmPhone.mutate(
          [
            {
              confirmationCode
            }
          ],
          {
            onSuccess: () => {
              queryClient.invalidateQueries({ queryKey: [QUERY_KEY.USER_PROFILE] })
            },
            onError: (error) => {
              console.error('Phone verification failed:', error)
            }
          }
        )
      }
    }
  }, [])

  return {
    isPending: confirmEmail.isPending || confirmPhone.isPending,
    isError: confirmEmail.isError || confirmPhone.isError,
    error: confirmEmail.error || confirmPhone.error
  }
}
