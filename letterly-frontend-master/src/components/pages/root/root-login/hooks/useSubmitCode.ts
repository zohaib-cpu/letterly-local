import { CodeFormData } from '../types'
import { useToasts } from '../../../../../context/toast-provider'
import { useOrganization } from '../../../../../hooks/useOrganization'
import { signIn } from 'next-auth/react'
import { SubmitHandler } from 'react-hook-form'
import { useCreateAccessCode } from '../../../../../services/mutation/useCreateAccessCode'
import { useState } from 'react'

export const useSubmitCode = (fingerprint: string) => {
  const { organization } = useOrganization()
  const createAccessCode = useCreateAccessCode()
  const { addErrorToast } = useToasts()
  const [isThrottled, setIsThrottled] = useState(false)

  const handleSubmit: SubmitHandler<CodeFormData> = async (formData) => {
    const { user_code } = formData

    if (isThrottled) {
      addErrorToast('Too many login attempts. Please wait 15 seconds before trying again.')
      return
    }

    try {
      const codeData = {
        code: user_code,
        fingerprint: fingerprint
      }

      const requestParams = {
        headers: {
          'X-Browser-ID': fingerprint
        }
      }

      const response = await createAccessCode.mutateAsync([organization, codeData, requestParams])

      const signInResult = await signIn('access-code', {
        username: response.data.username,
        email: response.data.email,
        code: user_code,
        organization: organization,
        fingerprint: fingerprint,
        redirect: true
      })

      if (signInResult?.status === 429) {
        setIsThrottled(true)
        addErrorToast('Too many login attempts. Please wait 15 seconds before trying again.')

        setTimeout(() => {
          setIsThrottled(false)
        }, 15000)

        return
      }

      if (signInResult?.error) {
        addErrorToast(signInResult.error)
      }
    } catch (error: any) {
      if (error.response?.status === 429) {
        setIsThrottled(true)
        addErrorToast('Too many login attempts. Please wait 15 seconds before trying again.')

        setTimeout(() => {
          setIsThrottled(false)
        }, 15000)
      } else {
        addErrorToast('Invalid access code.')
      }
    }
  }

  return handleSubmit
}
