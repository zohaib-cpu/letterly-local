import { useFormWithSchema } from 'components/common/form/hooks/useFormWithSchema'
import { useSubmitUpdatePersonalDetails } from './hooks/useSubmitUpdatePersonalDetails'
import { PERSONAL_DETAILS_FORM_SCHEMA } from './schemas'
import { Form as FormProvider } from 'components/ui/form'
import { Button } from 'components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from 'components/ui/card'
import { PenIcon } from 'lucide-react'
import React, { useState } from 'react'
import { SubmitButton } from '@/components/common/form/components/form-btn-submit'
import { FormText } from '@/components/common/form/components/form-text'
import { FORM_FIELD, FORM_LABEL, FORM_PLACEHOLDER } from './consts'
import { useAdminSpecificStudent } from '@/services/query/useAdminSpecificStudent'
import { ViewError } from '@/components/common/view-error/view-error'
import { cn } from '@/utils/cn'
import VerificationStatusLabel from './partials/verification-status-label'
import { ViewLoadingVerificationBox } from '@/components/common/view-loading/view-loading-verification-box'
import { useOrganization } from '@/hooks/useOrganization'
import { useStudentId } from '@/hooks/useStudentId'
import { FormPhoneNumber } from '@/components/common/form/components/form-phone-number'
import {
  SHARED_FORM_FIELD,
  SHARED_FORM_LABEL,
  SHARED_FORM_PLACEHOLDER
} from '@/components/common/form/shared-form-fields/consts'
import VerificationStatusButton from '@/components/pages/shared/shared-profile/partials/personal-tab/fieldset-personal-details/partials/verification-status-button'

import { StatusBadge } from '@/components/common/status-badge/status-badge'

export const FormPersonalDetails = () => {
  const { organization } = useOrganization()
  const { studentId } = useStudentId()

  const [editMode, setEditMode] = useState(false)
  const { data, isPending, isError, error } = useAdminSpecificStudent([
    String(studentId),
    organization
  ])

  const form = useFormWithSchema(
    {
      mode: 'all',
      values: {
        [FORM_FIELD.FIRST_NAME]: data?.rawData.firstName || '',
        [FORM_FIELD.LAST_NAME]: data?.rawData.lastName || '',
        [FORM_FIELD.EMAIL]: data?.rawData?.userEmail?.email || '',
        [SHARED_FORM_FIELD.PHONE_NUMBER]: data?.rawData?.userPhone?.phoneNumber || '',
        [FORM_FIELD.DATE_OF_BIRTH]: data?.rawData?.dateOfBirth || ''
      }
    },
    PERSONAL_DETAILS_FORM_SCHEMA
  )

  const toggleEditMode = () => {
    setEditMode(!editMode)
    form.reset()
  }

  const { onSubmit } = useSubmitUpdatePersonalDetails(form, studentId, setEditMode)

  if (isPending) {
    return <ViewLoadingVerificationBox />
  }

  if (isError) {
    return <ViewError error={error} />
  }

  return (
    <Card
      className={cn('p-4 rounded-lg', {
        'border-2 border-primary': editMode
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
                {...(editMode && { required: true })}
                className="w-full"
                wrapperClass="grid lg:grid-cols-[100px_1fr] items-center gap-4"
                disabled={!editMode}
                variant="form"
              />
              <FormText
                name={FORM_FIELD.LAST_NAME}
                label={FORM_LABEL[FORM_FIELD.LAST_NAME]}
                placeholder={FORM_PLACEHOLDER[FORM_FIELD.LAST_NAME]}
                {...(editMode && { required: true })}
                className="w-full"
                wrapperClass="grid lg:grid-cols-[100px_1fr] items-center gap-4"
                disabled={!editMode}
                variant="form"
              />
              <FormText
                name={FORM_FIELD.EMAIL}
                additionalLabel={
                  <VerificationStatusLabel
                    isPendingVerification={data.isEmailPendingVerification}
                  />
                }
                label={FORM_LABEL[FORM_FIELD.EMAIL]}
                placeholder={FORM_PLACEHOLDER[FORM_FIELD.EMAIL]}
                {...(editMode && { required: true })}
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
                additionalLabel={
                  <VerificationStatusButton
                    isPendingVerification={data.isPhonePendingVerification}
                    editMode={editMode}
                  />
                }
              />
              <FormText
                name={FORM_FIELD.DATE_OF_BIRTH}
                label={FORM_LABEL[FORM_FIELD.DATE_OF_BIRTH]}
                placeholder={FORM_PLACEHOLDER[FORM_FIELD.DATE_OF_BIRTH]}
                type="date"
                className="w-full"
                wrapperClass="grid lg:grid-cols-[100px_1fr] items-center gap-4"
                disabled={!editMode}
                variant="form"
              />
              <div className="grid lg:grid-cols-[100px_1fr] items-center gap-4">
                <label className="text-sm font-medium text-gray-700">Account Status</label>
                <StatusBadge
                  userLinkStatusId={
                    (data?.rawData?.userLinkStatus as any)?.id
                      ? Number((data.rawData.userLinkStatus as any).id)
                      : undefined
                  }
                  fallbackActive={data?.rawData?.active}
                  showConsistencyWarning={true}
                />
              </div>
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
