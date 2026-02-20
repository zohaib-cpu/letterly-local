import { signIn } from 'next-auth/react'
import React from 'react'
import { nanoid } from 'nanoid'
import { useSearchParams } from 'next/navigation'

import GoogleIcon from '../../../../../assets/google-sso.svg'
import { Button } from '../../../../ui/button'
import { useCreateSocialLogin } from '@/services/mutation/useCreateSocialLogin'
import { useOrganization } from '@/hooks/useOrganization'
import { useToasts } from '@/context/toast-provider'
import { catchAxiosError } from '@/utils/catch-axios-error'

export const FormSso: React.FC = () => {
  const { addErrorToast } = useToasts()
  const createSocialLogin = useCreateSocialLogin()
  const { organization } = useOrganization()
  const searchParams = useSearchParams()

  const handleSsoLogin = async () => {
    try {
      const hash = nanoid(50)
      const callbackUrl = searchParams.get('callbackUrl')

      await createSocialLogin.mutateAsync(
        [
          {
            hash,
            organizationSlug: organization,
            userTypeId: 1
          }
        ],
        {
          onError: (error) => {
            console.error('Full error:', error)
            addErrorToast(catchAxiosError(error))
          }
        }
      )

      const loginCallbackUrl = callbackUrl
        ? `/${organization}/login?state=${hash}&callbackUrl=${encodeURIComponent(callbackUrl)}`
        : `/${organization}/login?state=${hash}`

      const result = await signIn(
        'cognito',
        {
          redirect: false,
          callbackUrl: loginCallbackUrl
        },
        {
          state: hash
        }
      )

      if (result?.url) {
        window.location.href = result.url
      }
    } catch (error) {
      console.error('SSO login error:', error)
      addErrorToast(catchAxiosError(error))
    }
  }

  return (
    <Button
      onClick={handleSsoLogin}
      size="outlined"
      variant="outlined"
      className="w-full justify-center text-sm"
    >
      <GoogleIcon className="h-5 w-5 mr-2" />
      Sign in with Google
    </Button>
  )
}
