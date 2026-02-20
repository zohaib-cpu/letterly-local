'use client'

import { useFormWithSchema } from '../../../../common/form/hooks/useFormWithSchema'
import { SubmitButton } from '../../../../common/form/components/form-btn-submit'
import { RESET_PASSWORD_FORM_SCHEMA } from '../schemas'
import { FormProvider } from 'react-hook-form'
import { useSubmitResetPassword } from '../hooks/useSubmitResetPassword'
import { usePasswordPolicy } from '@/services/query/usePasswordPolicy'
import { SharedPasswordFields } from '@/components/common/form/shared-form-fields/shared-password-fields'
import { useSearchParams } from 'next/navigation'
import { URL_PARAMS } from '@/data/url-params'
import { USER_TYPE } from '@/data/user-type'
import { ViewLoadingSelect } from '@/components/common/view-loading/view-loading-select'
import { AlertBox } from '@/components/common/alert-box/alert-box'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { Routes } from '@/data/routes'
import React from 'react'
import { useOrganization } from '@/hooks/useOrganization'

export const FormResetPassword = () => {
  const { data, isPending } = usePasswordPolicy([])
  const { organization } = useOrganization()
  const searchParams = useSearchParams()
  const userType = searchParams.get(URL_PARAMS.USER_TYPE_NAME)
  const passwordPolicy = data?.userTypePasswordPolicy(userType?.toUpperCase() as USER_TYPE)

  const form = useFormWithSchema(
    {
      mode: 'all',
      context: {
        passwordPolicy: passwordPolicy
      },
      defaultValues: {}
    },
    RESET_PASSWORD_FORM_SCHEMA
  )

  const { handleSubmit, isResetSuccess } = useSubmitResetPassword()

  return (
    <>
      {isResetSuccess ? (
        <div className="text-center flex flex-col gap-6">
          <AlertBox title="Password has been successfully changed." />
          <Button className="w-fit">
            <Link href={`/${organization}${Routes.LOGIN}`}>Login page</Link>
          </Button>
        </div>
      ) : (
        <FormProvider {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
            {isPending ? (
              <>
                <ViewLoadingSelect label />
                <ViewLoadingSelect label />
              </>
            ) : (
              <>
                <SharedPasswordFields passwordPolicy={passwordPolicy} />
                <SubmitButton>Change Password</SubmitButton>
              </>
            )}
          </form>
        </FormProvider>
      )}
    </>
  )
}
