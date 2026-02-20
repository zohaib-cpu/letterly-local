import { SubmitButton } from '../../../../common/form/components/form-btn-submit'
import { FormText } from '../../../../common/form/components/form-text'
import { useFormWithSchema } from '../../../../common/form/hooks/useFormWithSchema'
import { FORM_FIELD, FORM_LABEL, FORM_PLACEHOLDER } from '../consts'
import { useSubmitCode } from '../hooks/useSubmitCode'
import { ACCESS_CODE_SCHEMA } from '../schemas'
import React, { useEffect, useState } from 'react'
import { FormProvider } from 'react-hook-form'
import { getBrowserFingerprint } from '../../../../../utils/fingerprint'

export const FormCode: React.FC = () => {
  const [fingerprint, setFingerprint] = useState<string>('')

  const form = useFormWithSchema(
    {
      mode: 'all',
      defaultValues: {
        user_code: ''
      }
    },
    ACCESS_CODE_SCHEMA
  )

  useEffect(() => {
    async function loadFingerprint() {
      const fp = await getBrowserFingerprint()
      setFingerprint(fp)
    }

    loadFingerprint()
  }, [])

  const submitWithFingerprint = useSubmitCode(fingerprint)

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    form.handleSubmit(submitWithFingerprint)(e)
  }

  return (
    <FormProvider {...form}>
      <form onSubmit={handleFormSubmit} method="POST" action="#" className="space-y-4">
        <FormText
          name={FORM_FIELD.USER_ACCESS_CODE}
          label={FORM_LABEL[FORM_FIELD.USER_ACCESS_CODE]}
          placeholder={FORM_PLACEHOLDER[FORM_FIELD.USER_ACCESS_CODE]}
          variant="form"
          className="w-full"
          wrapperClass="space-y-2"
        />
        <SubmitButton className="min-w-32">Sign in</SubmitButton>
      </form>
    </FormProvider>
  )
}
