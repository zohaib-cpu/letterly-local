'use client'

import { useFormWithSchema } from '../../../../common/form/hooks/useFormWithSchema'
import { SubmitButton } from '../../../../common/form/components/form-btn-submit'
import { NEW_PASSWORD_FORM_SCHEMA } from '../schemas'
import { FormProvider } from 'react-hook-form'
import { useSubmitNewPassword } from '../hooks/useSubmitNewPassword'
import { usePasswordPolicy } from '@/services/query/usePasswordPolicy'
import { ViewLoadingSelect } from '@/components/common/view-loading/view-loading-select'
import { USER_TYPE } from '@/data/user-type'
import React from 'react'
import { SharedPasswordFields } from '@/components/common/form/shared-form-fields/shared-password-fields'
import { AlertBox } from '@/components/common/alert-box/alert-box'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { Routes } from '@/data/routes'
import { useOrganization } from '@/hooks/useOrganization'

export const FormNewPassword: React.FC<{ userType: USER_TYPE; userEmail: string }> = (props) => {
  const { userType, userEmail } = props
  const { organization } = useOrganization()
  const { data, isPending } = usePasswordPolicy([])
  const passwordPolicy = data?.userTypePasswordPolicy(userType)

  const form = useFormWithSchema(
    {
      mode: 'all',
      context: {
        passwordPolicy: passwordPolicy
      },
      defaultValues: {}
    },
    NEW_PASSWORD_FORM_SCHEMA
  )

  const { handleSubmit, isSuccess } = useSubmitNewPassword(userEmail)

  return (
    <>
      {isSuccess ? (
        <div className="text-center flex flex-col gap-6">
          <AlertBox title="Password has been successfully changed." />
          <Button className="w-fit">
            <Link href={`/${organization}${Routes.LOGIN}`}>Go to Letterly.io platform</Link>
          </Button>
        </div>
      ) : (
        <FormProvider {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
            {isPending ? (
              <>
                <ViewLoadingSelect label />
                <ViewLoadingSelect label />
                <ViewLoadingSelect label />
              </>
            ) : (
              <>
                <SharedPasswordFields passwordPolicy={passwordPolicy} isTemporaryPassword />
                <div className="space-x-4">
                  <Button className="w-fit" variant="outlined">
                    <Link href={`/${organization}${Routes.LOGIN}`}>Cancel</Link>
                  </Button>
                  <SubmitButton>Change Password</SubmitButton>
                </div>
              </>
            )}
          </form>
        </FormProvider>
      )}
    </>
  )
}
