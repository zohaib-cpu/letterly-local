import { useFormWithSchema } from '@/components/common/form/hooks/useFormWithSchema'
import { useEffect, useState } from 'react'
import { FormProvider } from 'react-hook-form'
import { usePasswordPolicy } from '../../../../../../../../services/query/usePasswordPolicy'
import ErrorMessage from '../../../../../../../common/form/components/error-message'
import { ViewLoadingSelect } from '../../../../../../../common/view-loading/view-loading-select'
import { FORM_FIELD, FORM_LABEL } from './consts'
import { FormText } from '@/components/common/form/components/form-text'
import { Button } from '@/components/ui/button'
import { SubmitButton } from '@/components/common/form/components/form-btn-submit'
import { DialogClose } from '@/components/ui/dialog'
import { NEW_STUDENT_DIALOG_SCHEMA } from './schemas'
import { FormDatePicker } from '@/components/common/form/components/form-date-picker'
import { SharedPasswordFields } from '@/components/common/form/shared-form-fields/shared-password-fields'
import { FormTextArea } from '@/components/common/form/components/form-textarea'
import { useSubmitCreateNewStudent } from './hooks/useSubmitCreateNewStudent'
import { RelationshipSelect } from './partials/relationship-select'
import { useUserProfile } from '@/services/query/useUserProfile'
import { SharedSmsNotificationAgreementField } from '@/components/common/form/shared-form-fields/shared-sms-notification-agreement-field'
import {
  SHARED_FORM_FIELD,
  SHARED_FORM_LABEL
} from '@/components/common/form/shared-form-fields/consts'

export const StudentDialog = () => {
  const submitCreate = useSubmitCreateNewStudent()
  const { data } = useUserProfile([])
  const { data: passwordPolicyData, isPending: isPasswordPolicyDataPending } = usePasswordPolicy([])

  const passwordPolicy = passwordPolicyData?.userTypePasswordPolicy('STUDENT')

  const form = useFormWithSchema(
    {
      mode: 'all',
      context: {
        passwordPolicy: passwordPolicy,
        parentEmail: data?.rawData.userEmail?.email
      },
      defaultValues: {
        [FORM_FIELD.FIRST_NAME]: '',
        [FORM_FIELD.MIDDLE_NAME]: '',
        [FORM_FIELD.LAST_NAME]: data?.rawData.lastName || '',
        [FORM_FIELD.SUFFIX]: '',
        [FORM_FIELD.BIRTH_DATE]: undefined,
        [FORM_FIELD.EMAIL]: '',
        [FORM_FIELD.RELATIONSHIP]: undefined,
        [FORM_FIELD.BIO_DESCRIPTION]: '',
        [SHARED_FORM_FIELD.SMS_NOTIFICATION_AGREEMENT]: false,
        [SHARED_FORM_FIELD.PHONE_NUMBER]: ''
      }
    },
    NEW_STUDENT_DIALOG_SCHEMA
  )

  const [previousEmail, setPreviousEmail] = useState('')
  const email = form.watch(FORM_FIELD.EMAIL)
  const firstName = form.watch(FORM_FIELD.FIRST_NAME)
  const parentEmail = data?.rawData.userEmail?.email
  const [showEmailNotification, setShowEmailNotification] = useState(false)

  useEffect(() => {
    if (!email || !firstName || !parentEmail) return

    const [baseEmail, domain] = (email || '').split('@')
    const [parentBase] = parentEmail.split('@')

    const currentBase = baseEmail?.split('+')[0]

    if (currentBase === parentBase) {
      const newEmail = `${parentBase}+${firstName.toLowerCase()}@${domain}`
      if (newEmail !== email && newEmail !== previousEmail) {
        form.setValue(FORM_FIELD.EMAIL, newEmail)
        setPreviousEmail(newEmail)
        setShowEmailNotification(true)
      }
    } else {
      setShowEmailNotification(false)
    }
  }, [email, firstName, parentEmail, form, previousEmail])

  const onSubmit = form.handleSubmit(submitCreate)

  return (
    <FormProvider {...form}>
      <form onSubmit={onSubmit} className="flex gap-4 flex-col">
        <div className="grid grid-cols-2 gap-4">
          <FormText
            label={FORM_LABEL[FORM_FIELD.FIRST_NAME]}
            name={FORM_FIELD.FIRST_NAME}
            wrapperClass="space-y-2"
            className="w-full"
            required
          />
          <FormText
            label={FORM_LABEL[FORM_FIELD.MIDDLE_NAME]}
            name={FORM_FIELD.MIDDLE_NAME}
            wrapperClass="space-y-2"
            className="w-full"
          />
          <FormText
            label={FORM_LABEL[FORM_FIELD.LAST_NAME]}
            name={FORM_FIELD.LAST_NAME}
            wrapperClass="space-y-2"
            className="w-full"
            required
          />
          <FormText
            label={FORM_LABEL[FORM_FIELD.SUFFIX]}
            name={FORM_FIELD.SUFFIX}
            wrapperClass="space-y-2"
            className="w-full"
          />
          <FormDatePicker
            showSelectors
            label={FORM_LABEL[FORM_FIELD.BIRTH_DATE]}
            name={FORM_FIELD.BIRTH_DATE}
            wrapperClass="space-y-2"
            required
            toYear={new Date().getFullYear()}
          />
          <div>
            <FormText
              type="email"
              label={FORM_LABEL[FORM_FIELD.EMAIL]}
              name={FORM_FIELD.EMAIL}
              wrapperClass="space-y-2"
              className="w-full"
              required
            />
            {showEmailNotification && (
              <ErrorMessage>
                Emails must be unique, updated to show student. Email will go to the parents email
                inbox
              </ErrorMessage>
            )}
          </div>
          <FormText
            type="tel"
            label={SHARED_FORM_LABEL[SHARED_FORM_FIELD.PHONE_NUMBER]}
            name={SHARED_FORM_FIELD.PHONE_NUMBER}
            wrapperClass="space-y-2"
            className="w-full"
          />
          <RelationshipSelect />
          <FormTextArea
            label={FORM_LABEL[FORM_FIELD.BIO_DESCRIPTION]}
            name={FORM_FIELD.BIO_DESCRIPTION}
            wrapperClass="space-y-2 col-span-2"
            className="w-full"
          />
        </div>
        {isPasswordPolicyDataPending ? (
          <ViewLoadingSelect label />
        ) : (
          <SharedPasswordFields isDialog passwordPolicy={passwordPolicy} />
        )}
        <SharedSmsNotificationAgreementField />
        <div className="flex justify-end gap-4">
          <DialogClose asChild>
            <Button variant="outlined" type="button">
              Cancel
            </Button>
          </DialogClose>
          <SubmitButton>{'Add Student'}</SubmitButton>
        </div>
      </form>
    </FormProvider>
  )
}
