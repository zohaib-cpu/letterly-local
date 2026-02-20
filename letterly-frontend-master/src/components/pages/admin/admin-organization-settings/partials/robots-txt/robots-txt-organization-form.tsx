'use client'

import React from 'react'
import { useFormWithSchema } from '@/components/common/form/hooks/useFormWithSchema'
import { SubmitButton } from '@/components/common/form/components/form-btn-submit'
import { FormProvider } from 'react-hook-form'
import { FORM_FIELD, FORM_LABEL } from './consts'
import { OrganizationDto } from '@/services/LetterlyApi'
import { FormTextArea } from '@/components/common/form/components/form-textarea'
import { ROBOTS_TXT_ORGANIZATION_SCHEMA } from './schemas'
import { useUpdateOrganizationRobots } from './hooks/useUpdateOrganizationRobots'

export const RobotsTxtOrganizationForm: React.FC<OrganizationDto> = ({ robotsTxt, id }) => {
  const form = useFormWithSchema(
    {
      mode: 'all',
      defaultValues: {
        [FORM_FIELD.ROBOTS_TXT]: robotsTxt ?? ''
      }
    },
    ROBOTS_TXT_ORGANIZATION_SCHEMA
  )

  const handleSubmit = useUpdateOrganizationRobots({ id: String(id) })

  return (
    <section>
      <FormProvider {...form}>
        <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-8">
          <div className="border p-4 rounded-md space-y-4">
            <FormTextArea name={FORM_FIELD.ROBOTS_TXT} label={FORM_LABEL[FORM_FIELD.ROBOTS_TXT]} />
          </div>

          <SubmitButton>Save</SubmitButton>
        </form>
      </FormProvider>
    </section>
  )
}
