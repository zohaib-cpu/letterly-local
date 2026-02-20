import React from 'react'
import { useFormWithSchema } from '@/components/common/form/hooks/useFormWithSchema'
import { FormProvider } from 'react-hook-form'
import { Button } from '@/components/ui/button'
import { SubmitButton } from '@/components/common/form/components/form-btn-submit'
import { DialogClose } from '@/components/ui/dialog'
import { USER_FORM_SCHEMA } from '../schemas'
import { FormText } from '@/components/common/form/components/form-text'
import { FORM_FIELD, FORM_LABEL, FORM_PLACEHOLDER } from '../consts'
import { useSubmitChangeAccessCode } from '../hooks/useSubmitChangeAccessCode'

import { Card } from '@/components/ui/card'

export const AccessCodeForm: React.FC = () => {
  const submitChangeAccessCode = useSubmitChangeAccessCode()

  const form = useFormWithSchema(
    {
      mode: 'all',
      defaultValues: {
        [FORM_FIELD.ACCESS_CODE]: undefined
      }
    },
    USER_FORM_SCHEMA
  )

  const onSubmit = form.handleSubmit(submitChangeAccessCode)

  return (
    <FormProvider {...form}>
      <form onSubmit={onSubmit} className="flex flex-col gap-y-4">
        <Card className="p-4">
          <FormText
            name={FORM_FIELD.ACCESS_CODE}
            label={FORM_LABEL[FORM_FIELD.ACCESS_CODE]}
            placeholder={FORM_PLACEHOLDER[FORM_FIELD.ACCESS_CODE]}
            wrapperClass="space-y-2"
            className="w-full"
            required
          />
        </Card>
        <div className="flex justify-end gap-4">
          <DialogClose asChild>
            <Button variant="outlined" type="button">
              Cancel
            </Button>
          </DialogClose>
          <SubmitButton>Change access code</SubmitButton>
        </div>
      </form>
    </FormProvider>
  )
}
