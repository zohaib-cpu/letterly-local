import { SubmitButton } from '../../../../common/form/components/form-btn-submit'
import { FormText } from '../../../../common/form/components/form-text'
import { useFormWithSchema } from '../../../../common/form/hooks/useFormWithSchema'
import { FORM_FIELD, FORM_LABEL, FORM_PLACEHOLDER } from '../consts'
import { useSubmitCredentials } from '../hooks/useSubmitCredentials'
import { CREDENTIALS_FORM_SCHEMA } from '../schemas'
import React from 'react'

import { FormProvider } from 'react-hook-form'

export const FormCredentials: React.FC = () => {
  const form = useFormWithSchema(
    {
      mode: 'all',
      defaultValues: {
        user_password: '',
        user_email: ''
      }
    },
    CREDENTIALS_FORM_SCHEMA
  )

  const onSubmit = useSubmitCredentials()

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Trim email value before submission (don't trim password)
    const values = form.getValues()
    const trimmedEmail =
      typeof values.user_email === 'string' ? values.user_email.trim() : values.user_email

    // Update form with trimmed email only
    form.setValue('user_email', trimmedEmail)

    form.handleSubmit(onSubmit)(e)
  }

  return (
    <FormProvider {...form}>
      <form onSubmit={handleFormSubmit} method="POST" action="#" className="space-y-4">
        <FormText
          name={FORM_FIELD.USER_EMAIL}
          label={FORM_LABEL[FORM_FIELD.USER_EMAIL]}
          placeholder={FORM_PLACEHOLDER[FORM_FIELD.USER_EMAIL]}
          variant="form"
          className="w-full"
          wrapperClass="space-y-2"
        />
        <FormText
          name={FORM_FIELD.USER_PASSWORD}
          label={FORM_LABEL[FORM_FIELD.USER_PASSWORD]}
          placeholder={FORM_PLACEHOLDER[FORM_FIELD.USER_PASSWORD]}
          variant="form"
          className="w-full"
          wrapperClass="space-y-2"
          showPasswordToggle
          type="password"
        />
        <SubmitButton className="min-w-32">Sign in</SubmitButton>
      </form>
    </FormProvider>
  )
}
