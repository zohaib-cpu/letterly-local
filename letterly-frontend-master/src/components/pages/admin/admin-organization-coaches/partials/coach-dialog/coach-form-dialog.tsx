import { useFormWithSchema } from '@/components/common/form/hooks/useFormWithSchema'
import { FormProvider } from 'react-hook-form'
import { Button } from '@/components/ui/button'
import { SubmitButton } from '@/components/common/form/components/form-btn-submit'
import { DialogClose } from '@/components/ui/dialog'
import { CoachDialogProps } from './types'
import { COACH_DIALOG_SCHEMA } from './schemas'
import { ACCORDION_VALUES, FORM_FIELD } from './consts'
import { EducationalBackgroundSection } from './partials/educational-background'
import { useSubmitCreateCoach } from './hooks/useSubmitCreateCoach'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { AdminCoachDto } from '@/services/LetterlyApi'
import { useSubmitUpdateCoach } from './hooks/useSubmitUpdateCoach'
import { SHARED_FORM_FIELD } from '@/components/common/form/shared-form-fields/consts'
import React from 'react'
import { CardAddressInformation } from '@/components/pages/admin/admin-organization-coaches/partials/coach-dialog/partials/card-address-information'
import { CardPersonalInformation } from '@/components/pages/admin/admin-organization-coaches/partials/coach-dialog/partials/card-personal-information'
import { FormAccordion } from '@/components/common/form/components/form-accordion'

export const CoachFormDialog = ({ isEdit }: CoachDialogProps) => {
  const { dialogData } = useDialogContext<AdminCoachDto>()
  const {
    firstName,
    middleName,
    lastName,
    userEmail,
    userPhone,
    country,
    stateProvince,
    city,
    postalCode,
    address1,
    dateOfBirth,
    userEducationalBackground
  } = dialogData

  const submitUpdate = useSubmitUpdateCoach()
  const submitCreate = useSubmitCreateCoach()

  const form = useFormWithSchema(
    {
      mode: 'all',
      defaultValues: {
        [FORM_FIELD.FIRST_NAME]: firstName ? firstName : undefined,
        [FORM_FIELD.MIDDLE_NAME]: middleName ? middleName : undefined,
        [FORM_FIELD.LAST_NAME]: lastName ? lastName : undefined,
        [FORM_FIELD.EMAIL]: userEmail?.email ? userEmail.email : undefined,
        [SHARED_FORM_FIELD.PHONE_NUMBER]: userPhone?.phoneNumber
          ? userPhone.phoneNumber
          : undefined,
        [FORM_FIELD.DATE_OF_BIRTH]: dateOfBirth ? new Date(dateOfBirth) : undefined,
        [FORM_FIELD.COUNTRY]: country
          ? {
              id: country.id,
              label: country.countryName,
              value: country.id
            }
          : undefined,
        [FORM_FIELD.STATE_PROVINCE]: stateProvince
          ? {
              id: stateProvince.id,
              label: stateProvince.stateName,
              value: stateProvince.id
            }
          : undefined,
        [FORM_FIELD.CITY]: city
          ? {
              id: city.id,
              label: city.cityName,
              value: city.id
            }
          : undefined,
        [FORM_FIELD.POSTAL_CODE]: postalCode
          ? {
              id: postalCode.id,
              label: postalCode.postalCode,
              value: postalCode.id
            }
          : undefined,
        [FORM_FIELD.ADDRESS_1]: address1 ? address1 : undefined,
        [FORM_FIELD.EDUCATIONAL_BACKGROUND]:
          userEducationalBackground?.length > 0
            ? userEducationalBackground.map((edu) => ({
                [FORM_FIELD.EDUCATIONAL_SCHOOL]: edu.educationalSchool,
                [FORM_FIELD.EDUCATIONAL_GRADUATION_YEAR]: edu.graduationYear
              }))
            : []
      }
    },
    COACH_DIALOG_SCHEMA
  )

  const onSubmit = form.handleSubmit(isEdit ? submitUpdate : submitCreate)

  const fieldToAccordionMap = {
    [ACCORDION_VALUES.CARD_PERSONAL_INFORMATION]: [
      FORM_FIELD.FIRST_NAME,
      FORM_FIELD.MIDDLE_NAME,
      FORM_FIELD.LAST_NAME,
      FORM_FIELD.EMAIL,
      FORM_FIELD.DATE_OF_BIRTH,
      SHARED_FORM_FIELD.PHONE_NUMBER
    ],
    [ACCORDION_VALUES.CARD_ADDRESS_INFORMATION]: [
      FORM_FIELD.COUNTRY,
      FORM_FIELD.STATE_PROVINCE,
      FORM_FIELD.CITY,
      FORM_FIELD.POSTAL_CODE,
      FORM_FIELD.ADDRESS_1
    ]
  }

  return (
    <FormProvider {...form}>
      <form onSubmit={onSubmit} className="flex flex-col">
        <FormAccordion
          className="space-y-4 mb-4"
          defaultValue={ACCORDION_VALUES.CARD_PERSONAL_INFORMATION}
          fieldToAccordionMap={fieldToAccordionMap}
        >
          <CardPersonalInformation />
          <CardAddressInformation />
        </FormAccordion>
        <EducationalBackgroundSection />
        <div className="flex justify-end gap-4">
          <DialogClose asChild>
            <Button variant="outlined" type="button">
              Cancel
            </Button>
          </DialogClose>
          <SubmitButton>{isEdit ? 'Update Coach' : 'Add Coach'}</SubmitButton>
        </div>
      </form>
    </FormProvider>
  )
}
