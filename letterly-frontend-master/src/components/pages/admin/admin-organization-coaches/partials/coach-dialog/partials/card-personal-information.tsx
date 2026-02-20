import { Card } from '@/components/ui/card'
import { AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { FormText } from '@/components/common/form/components/form-text'
import {
  ACCORDION_VALUES,
  FORM_FIELD,
  FORM_LABEL,
  FORM_PLACEHOLDER
} from '@/components/pages/admin/admin-organization-coaches/partials/coach-dialog/consts'
import { FormDatePicker } from '@/components/common/form/components/form-date-picker'
import { FormPhoneNumber } from '@/components/common/form/components/form-phone-number'
import {
  SHARED_FORM_FIELD,
  SHARED_FORM_LABEL,
  SHARED_FORM_PLACEHOLDER
} from '@/components/common/form/shared-form-fields/consts'
import React from 'react'

export const CardPersonalInformation = () => {
  return (
    <Card className="p-4">
      <AccordionItem value={ACCORDION_VALUES.CARD_PERSONAL_INFORMATION}>
        <AccordionTrigger className="py-0 text-base">Personal information</AccordionTrigger>
        <AccordionContent className="pt-4">
          <div className="space-y-4">
            <FormText
              label={FORM_LABEL[FORM_FIELD.FIRST_NAME]}
              name={FORM_FIELD.FIRST_NAME}
              placeholder={FORM_PLACEHOLDER[FORM_FIELD.FIRST_NAME]}
              required
              wrapperClass="space-y-2"
              className="w-full"
            />
            <FormText
              label={FORM_LABEL[FORM_FIELD.MIDDLE_NAME]}
              name={FORM_FIELD.MIDDLE_NAME}
              placeholder={FORM_PLACEHOLDER[FORM_FIELD.MIDDLE_NAME]}
              wrapperClass="space-y-2"
              className="w-full"
            />
            <FormText
              label={FORM_LABEL[FORM_FIELD.LAST_NAME]}
              name={FORM_FIELD.LAST_NAME}
              placeholder={FORM_PLACEHOLDER[FORM_FIELD.LAST_NAME]}
              required
              wrapperClass="space-y-2"
              className="w-full"
            />
            <FormText
              label={FORM_LABEL[FORM_FIELD.EMAIL]}
              name={FORM_FIELD.EMAIL}
              placeholder={FORM_PLACEHOLDER[FORM_FIELD.EMAIL]}
              required
              type="email"
              variant="form"
              className="w-full"
              wrapperClass="space-y-2"
            />
            <FormDatePicker
              label={FORM_LABEL[FORM_FIELD.DATE_OF_BIRTH]}
              name={FORM_FIELD.DATE_OF_BIRTH}
              required
              showSelectors
              toYear={new Date().getFullYear()}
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
  )
}
