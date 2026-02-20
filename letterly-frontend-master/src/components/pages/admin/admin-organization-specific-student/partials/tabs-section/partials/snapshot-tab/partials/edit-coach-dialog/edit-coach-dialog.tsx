import React, { useState } from 'react'
import { useFormWithSchema } from '@/components/common/form/hooks/useFormWithSchema'
import { FormProvider } from 'react-hook-form'
import { Button } from '@/components/ui/button'
import { SubmitButton } from '@/components/common/form/components/form-btn-submit'
import { DialogClose } from '@/components/ui/dialog'
import { EDIT_COACH_SCHEMA } from './schemas'
import { useSubmitEditCoach } from './hooks/useSubmitEditCoach'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { FORM_FIELD } from './consts'
import { createSelectOptionSafe } from '@/utils/create-select-option-safe'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { EditCoachFormData } from './types'
import { SelectorCoach } from './partials/selector-coach'

export const EditCoachDialog = () => {
  const { dialogData } = useDialogContext<any>()
  const { class: classData } = dialogData
  const [showConfirmation, setShowConfirmation] = useState(false)

  const submitEditCoach = useSubmitEditCoach()

  const form = useFormWithSchema(
    {
      mode: 'all',
      defaultValues: {
        [FORM_FIELD.COACH]: createSelectOptionSafe(classData.coach, 'fullUserName')
      }
    },
    EDIT_COACH_SCHEMA
  )

  const { handleSubmit, watch } = form
  const selectedCoach = watch(FORM_FIELD.COACH)

  const onSubmit = handleSubmit(async (data: EditCoachFormData) => {
    if (showConfirmation) {
      await submitEditCoach(data)
    } else {
      setShowConfirmation(true)
    }
  })

  const handleDiscard = () => {
    setShowConfirmation(false)
  }

  return (
    <FormProvider {...form}>
      <form onSubmit={onSubmit} className="flex gap-4 flex-col">
        {!showConfirmation ? (
          <>
            <SelectorCoach />
            <div className="flex justify-end gap-4">
              <DialogClose asChild>
                <Button variant="outlined" type="button">
                  Cancel
                </Button>
              </DialogClose>
              <SubmitButton>Update coach</SubmitButton>
            </div>
          </>
        ) : (
          <>
            <Alert>
              <AlertTitle className="text-lg">
                Are you sure you want to change the coach?
              </AlertTitle>
              <AlertDescription className="mt-2">
                Selected Coach: {selectedCoach?.label}
              </AlertDescription>
            </Alert>
            <div className="flex justify-end gap-4">
              <Button variant="outlined" type="button" onClick={handleDiscard}>
                Discard changes
              </Button>
              <SubmitButton>Save changes</SubmitButton>
            </div>
          </>
        )}
      </form>
    </FormProvider>
  )
}
