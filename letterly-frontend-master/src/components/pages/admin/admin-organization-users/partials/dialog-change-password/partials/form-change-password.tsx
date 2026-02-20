import React from 'react'
import { useFormWithSchema } from '@/components/common/form/hooks/useFormWithSchema'
import { FormProvider } from 'react-hook-form'
import { Button } from '@/components/ui/button'
import { SubmitButton } from '@/components/common/form/components/form-btn-submit'
import { DialogClose } from '@/components/ui/dialog'
import { CHANGE_PASSWORD_FORM_SCHEMA } from '../schemas'
import { useSubmitChangePassword } from '../hooks/useSubmitChangePassword'
import { SharedPasswordFields } from '@/components/common/form/shared-form-fields/shared-password-fields'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { AdminUserDto } from '@/services/LetterlyApi'
import { usePasswordPolicy } from '@/services/query/usePasswordPolicy'
import { USER_TYPE } from '@/data/user-type'
import { SHARED_FORM_FIELD } from '@/components/common/form/shared-form-fields/consts'

export const FormChangePassword: React.FC = () => {
  const { dialogData } = useDialogContext<AdminUserDto>()
  const { data } = usePasswordPolicy([])
  const passwordPolicy = data?.userTypePasswordPolicy(dialogData.userType.userType as USER_TYPE)

  const form = useFormWithSchema(
    {
      mode: 'all',
      context: {
        passwordPolicy
      },
      defaultValues: {
        [SHARED_FORM_FIELD.NEW_PASSWORD]: '',
        [SHARED_FORM_FIELD.CONFIRM_PASSWORD]: ''
      }
    },
    CHANGE_PASSWORD_FORM_SCHEMA
  )

  const handleSubmit = useSubmitChangePassword()

  const onSubmit = form.handleSubmit(handleSubmit)

  return (
    <FormProvider {...form}>
      <form onSubmit={onSubmit} className="flex flex-col gap-y-4">
        <SharedPasswordFields isDialog passwordPolicy={passwordPolicy} />
        <div className="flex justify-end gap-4">
          <DialogClose asChild>
            <Button variant="outlined" type="button">
              Cancel
            </Button>
          </DialogClose>
          <SubmitButton>Change password</SubmitButton>
        </div>
      </form>
    </FormProvider>
  )
}
