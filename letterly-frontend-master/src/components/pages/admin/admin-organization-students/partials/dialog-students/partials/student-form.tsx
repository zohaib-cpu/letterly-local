import { useFormWithSchema } from '@/components/common/form/hooks/useFormWithSchema'
import { FormProvider } from 'react-hook-form'
import { Button } from '@/components/ui/button'
import { SubmitButton } from '@/components/common/form/components/form-btn-submit'
import { DialogClose } from '@/components/ui/dialog'
import { StudentDialogProps } from '../types'
import { STUDENT_FORM_SCHEMA } from '../schemas'

import { FormText } from '@/components/common/form/components/form-text'
import { FORM_FIELD, FORM_LABEL, FORM_PLACEHOLDER } from '../consts'
import { useSubmitCreateStudent } from '../hooks/useSubmitCreateStudent'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { AdminUserDto } from '@/services/LetterlyApi'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger
} from '@/components/ui/accordion'
import { Card } from '@/components/ui/card'
import { FormDatePicker } from '@/components/common/form/components/form-date-picker'
import {
  SHARED_FORM_FIELD,
  SHARED_FORM_LABEL,
  SHARED_FORM_PLACEHOLDER
} from '@/components/common/form/shared-form-fields/consts'
import { FormPhoneNumber } from '@/components/common/form/components/form-phone-number'
import React from 'react'

export const StudentForm = ({ isEdit: _isEdit }: StudentDialogProps) => {
  const { dialogData } = useDialogContext<AdminUserDto>()
  const { firstName, middleName, lastName, userEmail, userPhone, dateOfBirth } = dialogData

  const submitCreate = useSubmitCreateStudent()

  const form = useFormWithSchema(
    {
      mode: 'all',
      defaultValues: {
        [FORM_FIELD.FIRST_NAME]: firstName ?? undefined,
        [FORM_FIELD.MIDDLE_NAME]: middleName ?? undefined,
        [FORM_FIELD.LAST_NAME]: lastName ?? undefined,
        [FORM_FIELD.EMAIL]: userEmail?.email ? userEmail.email : undefined,
        [SHARED_FORM_FIELD.PHONE_NUMBER]: userPhone?.phoneNumber
          ? userPhone.phoneNumber
          : undefined,
        [FORM_FIELD.DATE_OF_BIRTH]: dateOfBirth ? new Date(dateOfBirth) : undefined
      }
    },
    STUDENT_FORM_SCHEMA
  )

  const onSubmit = form.handleSubmit(submitCreate)

  return (
    <FormProvider {...form}>
      <form onSubmit={onSubmit} className="flex flex-col">
        <Accordion
          className="space-y-4 mb-4"
          type="multiple"
          defaultValue={['student-personal-information']}
        >
          <Card className="p-4">
            <AccordionItem value="student-personal-information">
              <AccordionTrigger className="py-0 text-base">Personal information</AccordionTrigger>
              <AccordionContent className="pt-4">
                <div className="space-y-4">
                  <FormText
                    name={FORM_FIELD.FIRST_NAME}
                    label={FORM_LABEL[FORM_FIELD.FIRST_NAME]}
                    placeholder={FORM_PLACEHOLDER[FORM_FIELD.FIRST_NAME]}
                    wrapperClass="space-y-2"
                    className="w-full"
                    required
                  />
                  <FormText
                    name={FORM_FIELD.MIDDLE_NAME}
                    label={FORM_LABEL[FORM_FIELD.MIDDLE_NAME]}
                    placeholder={FORM_PLACEHOLDER[FORM_FIELD.MIDDLE_NAME]}
                    wrapperClass="space-y-2"
                    className="w-full"
                  />
                  <FormText
                    name={FORM_FIELD.LAST_NAME}
                    label={FORM_LABEL[FORM_FIELD.LAST_NAME]}
                    placeholder={FORM_PLACEHOLDER[FORM_FIELD.FIRST_NAME]}
                    wrapperClass="space-y-2"
                    className="w-full"
                    required
                  />
                  <FormDatePicker
                    label={FORM_LABEL[FORM_FIELD.DATE_OF_BIRTH]}
                    name={FORM_FIELD.DATE_OF_BIRTH}
                    required
                    showSelectors
                    toYear={new Date().getFullYear()}
                    maxDate={new Date()}
                  />
                  <FormText
                    name={FORM_FIELD.EMAIL}
                    label={FORM_LABEL[FORM_FIELD.EMAIL]}
                    placeholder={FORM_PLACEHOLDER[FORM_FIELD.EMAIL]}
                    type="email"
                    variant="form"
                    className="w-full"
                    wrapperClass="space-y-2"
                    required
                  />
                  <FormPhoneNumber
                    name={SHARED_FORM_FIELD.PHONE_NUMBER}
                    placeholder={SHARED_FORM_PLACEHOLDER[SHARED_FORM_FIELD.PHONE_NUMBER]}
                    label={SHARED_FORM_LABEL[SHARED_FORM_FIELD.PHONE_NUMBER]}
                    wrapperClass="w-full"
                    className="w-full"
                    required
                  />
                </div>
              </AccordionContent>
            </AccordionItem>
          </Card>
        </Accordion>
        <div className="flex justify-end gap-4">
          <DialogClose asChild>
            <Button variant="outlined" type="button">
              Cancel
            </Button>
          </DialogClose>
          <SubmitButton>Add Student</SubmitButton>
        </div>
      </form>
    </FormProvider>
  )
}
