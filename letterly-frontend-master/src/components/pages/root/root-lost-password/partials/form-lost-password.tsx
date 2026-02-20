'use client'

import { useFormWithSchema } from '../../../../common/form/hooks/useFormWithSchema'
import { FormText } from '../../../../common/form/components/form-text'
import { SubmitButton } from '../../../../common/form/components/form-btn-submit'
import { FormProvider } from 'react-hook-form'
import { LOST_PASSWORD_FORM_SCHEMA } from '../schemas'
import { FORM_FIELD, FORM_PLACEHOLDER } from '../consts'
import { useSubmitLostPassword } from '../hooks/useSubmitLostPassword'
import { AlertBox } from '../../../../common/alert-box/alert-box'

export const FormLostPassword = () => {
  const form = useFormWithSchema(
    {
      mode: 'all',
      defaultValues: {}
    },
    LOST_PASSWORD_FORM_SCHEMA
  )

  const { handleSubmit, isResetSuccess } = useSubmitLostPassword()

  return (
    <>
      {isResetSuccess ? (
        <AlertBox
          title="Password reset link has been sent to your email."
          description={
            <p className="mt-4 text-base">
              If an account with that email exists, you will receive a password reset link shortly.
              Please check your inbox and follow the instructions. If you don&apos;t see the email,
              check your spam folder.
            </p>
          }
        />
      ) : (
        <FormProvider {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
            <FormText
              name={FORM_FIELD.USER_EMAIL}
              placeholder={FORM_PLACEHOLDER[FORM_FIELD.USER_EMAIL]}
              variant="form"
              className="w-full"
              wrapperClass="space-y-2"
            />
            <SubmitButton className="min-w-32">Send reset link</SubmitButton>
          </form>
        </FormProvider>
      )}
    </>
  )
}
