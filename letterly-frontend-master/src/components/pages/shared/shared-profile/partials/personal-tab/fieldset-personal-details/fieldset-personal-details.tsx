import { useParentChildDetails } from '../../../../../../../hooks/useParentChildDetails'
import { useScope } from '../../../../../../../hooks/useScope'
import { usePasswordPolicy } from '../../../../../../../services/query/usePasswordPolicy'
import { useFormWithSchema } from '../../../../../../common/form/hooks/useFormWithSchema'
import { useUserProfile } from '../../../../../../../services/query/useUserProfile'
import { useSubmitUpdatePersonalDetails } from './hooks/useSubmitUpdatePersonalDetails'
import { PERSONAL_DETAILS_FORM_SCHEMA } from './schemas'
import { Form as FormProvider } from '../../../../../../ui/form'
import { Button } from '../../../../../../ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '../../../../../../ui/card'
import { PenIcon } from 'lucide-react'
import React, { useState } from 'react'

import { FORM_FIELD, FORM_LABEL, FORM_PLACEHOLDER } from '../../consts'
import { SubmitButton } from '../../../../../../common/form/components/form-btn-submit'
import { FormText } from '../../../../../../common/form/components/form-text'
import VerificationStatusButton from './partials/verification-status-button'
import { cn } from '@/utils/cn'
import { FormDatePicker } from '@/components/common/form/components/form-date-picker'
import { SharedPasswordFields } from '@/components/common/form/shared-form-fields/shared-password-fields'
import {
  SHARED_FORM_FIELD,
  SHARED_FORM_LABEL,
  SHARED_FORM_PLACEHOLDER
} from '@/components/common/form/shared-form-fields/consts'
import { FormPhoneNumber } from '@/components/common/form/components/form-phone-number'

export const FieldsetPersonalDetails = () => {
  const { currentUserType } = useScope()
  const { parentHeaders, isParentChildScope } = useParentChildDetails()
  const [editMode, setEditMode] = useState(false)
  const [isChangePasswordVisible, setIsChangePasswordVisible] = useState(false)
  const { data: passwordPolicyData } = usePasswordPolicy([])
  const passwordPolicy = passwordPolicyData?.userTypePasswordPolicy(currentUserType)

  const { data } = useUserProfile([
    {
      headers: parentHeaders
    }
  ])

  const isEmailPendingVerification = data?.rawData.emailPendingVerification
  const isPhonePendingVerification = data?.rawData.phonePendingVerification

  const form = useFormWithSchema(
    {
      context: {
        passwordPolicy: passwordPolicy
      },
      mode: 'all',
      values: {
        [FORM_FIELD.FIRST_NAME]: data?.rawData.firstName ?? '',
        [FORM_FIELD.LAST_NAME]: data?.rawData.lastName ?? '',
        [FORM_FIELD.EMAIL]: data?.rawData?.userEmail?.email ?? '',
        [SHARED_FORM_FIELD.PHONE_NUMBER]: data?.rawData?.userPhone?.phoneNumber ?? '',
        [FORM_FIELD.DATE_OF_BIRTH]: data?.rawData?.dateOfBirth
          ? new Date(data?.rawData?.dateOfBirth)
          : undefined,
        [SHARED_FORM_FIELD.NEW_PASSWORD]: '',
        [SHARED_FORM_FIELD.CONFIRM_PASSWORD]: ''
      }
    },
    PERSONAL_DETAILS_FORM_SCHEMA
  )

  const toggleEditMode = () => {
    setEditMode(!editMode)
    setIsChangePasswordVisible(false)
    form.reset()
  }

  const toggleChangePasswordFields = () => {
    setIsChangePasswordVisible((prev) => !prev)
  }

  const { onSubmit } = useSubmitUpdatePersonalDetails(form, setEditMode, setIsChangePasswordVisible)

  return (
    <Card
      className={cn('mb-6 p-4 rounded-lg', {
        'border-2 border-primary': editMode
      })}
    >
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-lg font-medium">Personal details</CardTitle>
        <Button variant="ghost" disabled={isParentChildScope} onClick={toggleEditMode}>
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
                  <VerificationStatusButton
                    isPendingVerification={isEmailPendingVerification}
                    editMode={editMode}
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
                    isPendingVerification={isPhonePendingVerification}
                    editMode={editMode}
                  />
                }
              />
              <FormDatePicker
                showSelectors
                name={FORM_FIELD.DATE_OF_BIRTH}
                label={FORM_LABEL[FORM_FIELD.DATE_OF_BIRTH]}
                wrapperClass="grid lg:grid-cols-[100px_1fr] items-center gap-4 [&>div]:flex"
                disabled={!editMode}
                maxDate={new Date()}
                toYear={new Date().getFullYear()}
                required
              />
            </div>
            {!data?.rawData.isSSO && (
              <React.Fragment>
                <div className="flex justify-start">
                  <Button
                    className="p-0"
                    type="button"
                    variant="link"
                    disabled={!editMode}
                    onClick={toggleChangePasswordFields}
                  >
                    Change password
                  </Button>
                </div>
                {isChangePasswordVisible && (
                  <SharedPasswordFields
                    passwordPolicy={passwordPolicy}
                    isPersonalDetails
                    isOldPassword
                  />
                )}
              </React.Fragment>
            )}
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
