'use client'

import { useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import { useUpdateSocialLogin } from '@/services/mutation/useUpdateSocialLogin'
import { URL_PARAMS } from '@/data/url-params'

export const SsoStateConfirm = () => {
  const updateSocialLogin = useUpdateSocialLogin()
  const searchParams = useSearchParams()
  const state = searchParams.get(URL_PARAMS.STATE)

  useEffect(() => {
    if (!state) return

    const handleSsoConfirm = async () => {
      if (!state) return

      await updateSocialLogin.mutateAsync(
        [
          {
            hash: state
          }
        ],
        {}
      )
    }

    handleSsoConfirm()
  }, [])

  return null
}
