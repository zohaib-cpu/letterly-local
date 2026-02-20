import { useOrganization } from '../../../../../hooks/useOrganization'
import { CredentialsFormData } from '../types'
import { useToasts } from '../../../../../context/toast-provider'
import { signIn } from 'next-auth/react'
import { useRouter, useSearchParams } from 'next/navigation'
import { SubmitHandler } from 'react-hook-form'
import { catchAxiosError } from '../../../../../utils/catch-axios-error'

export const useSubmitCredentials = () => {
  const { addErrorToast } = useToasts()
  const router = useRouter()
  const searchParams = useSearchParams()
  const { organization } = useOrganization()

  const handleSubmit: SubmitHandler<CredentialsFormData> = async (formData) => {
    const { user_password, user_email } = formData

    try {
      const response = await signIn('credentials', {
        email: user_email.toLowerCase(),
        password: user_password,
        organization: organization,
        redirect: false
      })

      if (response?.ok) {
        // Check for callbackUrl parameter
        const callbackUrl = searchParams.get('callbackUrl')
        if (callbackUrl) {
          router.replace(callbackUrl)
        } else {
          router.replace(organization)
        }
      }

      if (!response?.ok) {
        addErrorToast(response?.error)
      }
    } catch (error) {
      console.log(`Error: ${catchAxiosError(error)}`)
    }
  }

  return handleSubmit
}
