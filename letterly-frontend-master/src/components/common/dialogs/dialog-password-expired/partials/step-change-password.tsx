import { useFormWithSchema } from '../../../../common/form/hooks/useFormWithSchema'
import { SubmitButton } from '../../../../common/form/components/form-btn-submit'
import { FormProvider } from 'react-hook-form'
import { usePasswordPolicy } from '@/services/query/usePasswordPolicy'
import { ViewLoadingSelect } from '@/components/common/view-loading/view-loading-select'
import React from 'react'
import { SharedPasswordFields } from '@/components/common/form/shared-form-fields/shared-password-fields'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { Routes } from '@/data/routes'
import { useOrganization } from '@/hooks/useOrganization'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { USER_TYPE } from '@/data/user-type'
import { PASSWORD_EXPIRED_SCHEMA } from '@/components/common/dialogs/dialog-password-expired/schemas'
import { useSubmitChangePassword } from '@/components/common/dialogs/dialog-password-expired/hooks/useSubmitChangePassword'

export const StepChangePassword: React.FC = () => {
  const { organization } = useOrganization()
  const { dialogData } = useDialogContext<{ userType: { userType: USER_TYPE } }>()

  const { data, isPending } = usePasswordPolicy([])
  const passwordPolicy = data?.userTypePasswordPolicy(dialogData.userType.userType)

  const form = useFormWithSchema(
    {
      mode: 'all',
      context: {
        passwordPolicy: passwordPolicy
      },
      defaultValues: {}
    },
    PASSWORD_EXPIRED_SCHEMA
  )

  const handleSubmit = useSubmitChangePassword()

  return (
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
            <SharedPasswordFields passwordPolicy={passwordPolicy} isOldPassword />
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
  )
}
