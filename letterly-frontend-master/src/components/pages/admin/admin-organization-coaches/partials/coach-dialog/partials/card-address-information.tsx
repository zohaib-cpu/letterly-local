import { Card } from '@/components/ui/card'
import { AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { CountrySelect } from '@/components/pages/admin/admin-organization-coaches/partials/coach-dialog/partials/country-select'
import { StateProvinceSelect } from '@/components/pages/admin/admin-organization-coaches/partials/coach-dialog/partials/state-province-select'
import { CitySelect } from '@/components/pages/admin/admin-organization-coaches/partials/coach-dialog/partials/city-select'
import { PostalCodeSelect } from '@/components/pages/admin/admin-organization-coaches/partials/coach-dialog/partials/postal-code-select'
import { FormText } from '@/components/common/form/components/form-text'
import {
  ACCORDION_VALUES,
  FORM_FIELD,
  FORM_LABEL,
  FORM_PLACEHOLDER
} from '@/components/pages/admin/admin-organization-coaches/partials/coach-dialog/consts'
import React from 'react'

export const CardAddressInformation = () => {
  return (
    <Card className="p-4">
      <AccordionItem value={ACCORDION_VALUES.CARD_ADDRESS_INFORMATION}>
        <AccordionTrigger className="py-0 text-base">Address information</AccordionTrigger>
        <AccordionContent className="pt-4">
          <div className="space-y-4">
            <CountrySelect />
            <StateProvinceSelect />
            <CitySelect />
            <PostalCodeSelect />
            <FormText
              label={FORM_LABEL[FORM_FIELD.ADDRESS_1]}
              name={FORM_FIELD.ADDRESS_1}
              placeholder={FORM_PLACEHOLDER[FORM_FIELD.ADDRESS_1]}
              required
              variant="form"
              className="w-full"
              wrapperClass="space-y-2"
            />
          </div>
        </AccordionContent>
      </AccordionItem>
    </Card>
  )
}
