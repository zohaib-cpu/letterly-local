import { FormText } from '@/components/common/form/components/form-text'
import { useFormWithSchema } from '@/components/common/form/hooks/useFormWithSchema'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { useOrganization } from '@/hooks/useOrganization'
import { useParentStudent } from '@/services/query/useParentStudent'
import { cn } from '@/utils/cn'
import React, { useState } from 'react'
import { FormProvider } from 'react-hook-form'
import { FORM_FIELD, FORM_LABEL, FORM_PLACEHOLDER } from './consts'
import { SubmitButton } from '@/components/common/form/components/form-btn-submit'
import { STUDENT_DETAILS_FORM_SCHEMA } from './schemas'
import { ViewError } from '@/components/common/view-error/view-error'
import { ViewLoadingFieldset } from '@/components/common/view-loading/view-loading-fieldset'
import { PenIcon } from 'lucide-react'
import { useUpdateStudentDetails } from './hooks/useUpdateStudentDetails'
import { FormDatePicker } from '@/components/common/form/components/form-date-picker'
import {
  SHARED_FORM_FIELD,
  SHARED_FORM_LABEL,
  SHARED_FORM_PLACEHOLDER
} from '@/components/common/form/shared-form-fields/consts'
import { FormPhoneNumber } from '@/components/common/form/components/form-phone-number'

export const StudentDetails = ({ studentId }: { studentId: number }) => {
  const { organization } = useOrganization()
  const [editMode, setEditMode] = useState(false)

  const { data, isPending, isError, error } = useParentStudent([Number(studentId), organization])

  const form = useFormWithSchema(
    {
      mode: 'all',
      values: {
        [FORM_FIELD.FIRST_NAME]: data?.rawData.firstName || '',
        [FORM_FIELD.LAST_NAME]: data?.rawData.lastName || '',
        [FORM_FIELD.EMAIL]: data?.rawData?.userEmail?.email || '',
        [SHARED_FORM_FIELD.PHONE_NUMBER]: data?.rawData?.userPhone?.phoneNumber || '',
        [FORM_FIELD.DATE_OF_BIRTH]: data?.rawData?.dateOfBirth
          ? new Date(data?.rawData?.dateOfBirth)
          : undefined
      }
    },
    STUDENT_DETAILS_FORM_SCHEMA
  )

  const toggleEditMode = () => {
    setEditMode(!editMode)
    form.reset()
  }

  const { onSubmit } = useUpdateStudentDetails(form, setEditMode, studentId)

  if (isError) {
    return <ViewError error={error} />
  }

  if (isPending) {
    return <ViewLoadingFieldset className="mb-6" />
  }

  return (
    <Card
      className={cn('mb-6', {
        'border-2 border-primary': editMode,
        'rounded-lg': !editMode
      })}
    >
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-lg font-medium">Personal details</CardTitle>
        <Button variant="ghost" onClick={toggleEditMode}>
          <PenIcon className="h-4 w-4" />
        </Button>
      </CardHeader>
      <CardContent>
        <FormProvider {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
              <FormText
                name={FORM_FIELD.FIRST_NAME}
                label={FORM_LABEL[FORM_FIELD.FIRST_NAME]}
                placeholder={FORM_PLACEHOLDER[FORM_FIELD.FIRST_NAME]}
                className="w-full"
                wrapperClass="grid lg:grid-cols-[100px_1fr] items-center gap-4"
                disabled={!editMode}
                variant="form"
              />
              <FormText
                name={FORM_FIELD.LAST_NAME}
                label={FORM_LABEL[FORM_FIELD.LAST_NAME]}
                placeholder={FORM_PLACEHOLDER[FORM_FIELD.LAST_NAME]}
                className="w-full"
                wrapperClass="grid lg:grid-cols-[100px_1fr] items-center gap-4"
                disabled={!editMode}
                variant="form"
              />
              <FormText
                name={FORM_FIELD.EMAIL}
                label={FORM_LABEL[FORM_FIELD.EMAIL]}
                placeholder={FORM_PLACEHOLDER[FORM_FIELD.EMAIL]}
                className="w-full"
                wrapperClass="grid lg:grid-cols-[100px_1fr] items-center gap-4 [&>div]:flex"
                disabled={!editMode}
                variant="form"
              />
              <FormPhoneNumber
                name={SHARED_FORM_FIELD.PHONE_NUMBER}
                placeholder={SHARED_FORM_PLACEHOLDER[SHARED_FORM_FIELD.PHONE_NUMBER]}
                label={SHARED_FORM_LABEL[SHARED_FORM_FIELD.PHONE_NUMBER]}
                className="w-full"
                wrapperClass="grid lg:grid-cols-[100px_1fr] items-center gap-4 [&>div]:flex"
                variant="form"
                disabled={!editMode}
              />
              <FormDatePicker
                showSelectors
                name={FORM_FIELD.DATE_OF_BIRTH}
                label={FORM_LABEL[FORM_FIELD.DATE_OF_BIRTH]}
                wrapperClass="grid lg:grid-cols-[100px_1fr] items-center gap-4"
                disabled={!editMode}
                required
              />
            </div>
            {editMode && (
              <div className="flex justify-end space-x-2 mt-4">
                <Button variant="outlined" onClick={toggleEditMode}>
                  Close
                </Button>
                <SubmitButton className="bg-primary text-white"> Save</SubmitButton>
              </div>
            )}
          </form>
        </FormProvider>
      </CardContent>
    </Card>
  )
}
