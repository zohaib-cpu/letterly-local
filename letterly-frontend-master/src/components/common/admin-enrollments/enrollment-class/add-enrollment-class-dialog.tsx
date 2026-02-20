import React from 'react'
import { useFormWithSchema } from '@/components/common/form/hooks/useFormWithSchema'
import { FormProvider } from 'react-hook-form'
import { Button } from '@/components/ui/button'
import { SubmitButton } from '@/components/common/form/components/form-btn-submit'
import { DialogClose } from '@/components/ui/dialog'
import { ADD_ENROLLMENT_CLASS_SCHEMA } from './schemas'
import { AvailableClassesSelect } from './partials/available-classes-select'
import { useSubmitAddEnrollmentClass } from './hooks/useSubmitAddEnrollmentClass'
import { useStudentId } from '@/hooks/useStudentId'
import { useDialogContext } from '../../form/dialog-form/dialog-provider'
import { AddEnrollmentClassType } from './types'

export const AddEnrollmentClassDialog = () => {
  const { dialogData } = useDialogContext<AddEnrollmentClassType>()
  const { id } = dialogData
  const { studentId } = useStudentId()
  const submitAddEnrollmentClass = useSubmitAddEnrollmentClass(id ? id : studentId)

  const form = useFormWithSchema(
    {
      mode: 'all'
    },
    ADD_ENROLLMENT_CLASS_SCHEMA
  )

  const onSubmit = form.handleSubmit(submitAddEnrollmentClass)

  return (
    <FormProvider {...form}>
      <form onSubmit={onSubmit} className="flex gap-4 flex-col">
        <AvailableClassesSelect />
        <div className="flex justify-end gap-4">
          <DialogClose asChild>
            <Button variant="outlined" type="button">
              Cancel
            </Button>
          </DialogClose>
          <SubmitButton>Add to class</SubmitButton>
        </div>
      </form>
    </FormProvider>
  )
}
