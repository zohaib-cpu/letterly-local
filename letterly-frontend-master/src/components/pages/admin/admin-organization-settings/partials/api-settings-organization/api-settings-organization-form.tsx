'use client'

import React, { useEffect } from 'react'
import { useFormWithSchema } from '@/components/common/form/hooks/useFormWithSchema'
import { SubmitButton } from '@/components/common/form/components/form-btn-submit'
import { FormProvider } from 'react-hook-form'
import { FORM_FIELD, FORM_LABEL, FORM_PLACEHOLDER } from './consts'
import { OrganizationDto } from '@/services/LetterlyApi'
import { FormText } from 'components/common/form/components/form-text'
import { API_KEYS_ORGANIZATION_SCHEMA } from './schemas'
import { FormSwitch } from '@/components/common/form/components/form-switch'
import { useUpdateOrganizationApiKeys } from './hooks/useUpdateOrganizationApiKeys'

export const ApiSettingsOrganizationForm: React.FC<OrganizationDto> = ({
  id,
  openAiKey,
  wordpressApiEnabled,
  wordpressApiKey,
  wordpressApiUrl,
  wordpressInApiKey,
  paymentProcessor,
  frontendUrl
}) => {
  const defaultValues = {
    [FORM_FIELD.OPEN_AI_KEY]: openAiKey || '',
    [FORM_FIELD.WORDPRESS_API_ENABLED]: wordpressApiEnabled || false,
    [FORM_FIELD.WORDPRESS_API_KEY]: wordpressApiKey || '',
    [FORM_FIELD.WORDPRESS_API_URL]: wordpressApiUrl || '',
    [FORM_FIELD.WORDPRESS_IN_API_KEY]: wordpressInApiKey || '',
    [FORM_FIELD.STRIPE_SECRET_KEY]: paymentProcessor?.secretKey || '',
    [FORM_FIELD.STRIPE_WEBHOOK_SECRET]: paymentProcessor?.webhookSecret || '',
    [FORM_FIELD.FRONTEND_URL]: frontendUrl || ''
  }

  const form = useFormWithSchema(
    {
      mode: 'all',
      defaultValues
    },
    API_KEYS_ORGANIZATION_SCHEMA
  )

  const { handleSubmit } = useUpdateOrganizationApiKeys({
    id: String(id),
    defaultValues: {
      openAiKey: openAiKey || null,
      wordpressApiEnabled: wordpressApiEnabled || null,
      wordpressApiKey: wordpressApiKey || null,
      wordpressApiUrl: wordpressApiUrl || null,
      wordpressInApiKey: wordpressInApiKey || null,
      stripeSecretKey: paymentProcessor?.secretKey || null,
      stripeWebhookSecret: paymentProcessor?.webhookSecret || null,
      frontendUrl: frontendUrl || null
    }
  })

  useEffect(() => {
    form.reset(defaultValues)
  }, [
    openAiKey,
    wordpressApiEnabled,
    wordpressApiKey,
    wordpressApiUrl,
    wordpressInApiKey,
    paymentProcessor?.secretKey,
    paymentProcessor?.webhookSecret,
    frontendUrl
  ])

  return (
    <section>
      <FormProvider {...form}>
        <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-8">
          <div className="border p-4 rounded-md space-y-4">
            {/* OpenAI Key */}
            <FormText
              name={FORM_FIELD.OPEN_AI_KEY}
              label={FORM_LABEL[FORM_FIELD.OPEN_AI_KEY]}
              type="text"
              placeholder={FORM_PLACEHOLDER[FORM_FIELD.OPEN_AI_KEY]}
              className="w-full"
            />

            {/* WordPress API Fields */}
            <div className="space-y-4 pt-4 border-t">
              <FormSwitch
                name={FORM_FIELD.WORDPRESS_API_ENABLED}
                label={FORM_LABEL[FORM_FIELD.WORDPRESS_API_ENABLED]}
              />

              <FormText
                name={FORM_FIELD.WORDPRESS_API_KEY}
                label={FORM_LABEL[FORM_FIELD.WORDPRESS_API_KEY]}
                type="text"
                placeholder={FORM_PLACEHOLDER[FORM_FIELD.WORDPRESS_API_KEY]}
                className="w-full"
              />

              <FormText
                name={FORM_FIELD.WORDPRESS_API_URL}
                label={FORM_LABEL[FORM_FIELD.WORDPRESS_API_URL]}
                type="text"
                placeholder={FORM_PLACEHOLDER[FORM_FIELD.WORDPRESS_API_URL]}
                className="w-full"
              />

              <FormText
                name={FORM_FIELD.WORDPRESS_IN_API_KEY}
                label={FORM_LABEL[FORM_FIELD.WORDPRESS_IN_API_KEY]}
                type="text"
                placeholder={FORM_PLACEHOLDER[FORM_FIELD.WORDPRESS_IN_API_KEY]}
                className="w-full"
              />
            </div>

            {/* Stripe API Fields */}
            <div className="space-y-4 pt-4 border-t">
              <FormText
                name={FORM_FIELD.STRIPE_SECRET_KEY}
                label={FORM_LABEL[FORM_FIELD.STRIPE_SECRET_KEY]}
                type="text"
                placeholder={FORM_PLACEHOLDER[FORM_FIELD.STRIPE_SECRET_KEY]}
                className="w-full"
              />

              <FormText
                name={FORM_FIELD.STRIPE_WEBHOOK_SECRET}
                label={FORM_LABEL[FORM_FIELD.STRIPE_WEBHOOK_SECRET]}
                type="text"
                placeholder={FORM_PLACEHOLDER[FORM_FIELD.STRIPE_WEBHOOK_SECRET]}
                className="w-full"
              />
            </div>

            {/* Frontend URL */}
            <div className="space-y-4 pt-4 border-t">
              <FormText
                name={FORM_FIELD.FRONTEND_URL}
                label={FORM_LABEL[FORM_FIELD.FRONTEND_URL]}
                type="text"
                placeholder={FORM_PLACEHOLDER[FORM_FIELD.FRONTEND_URL]}
                className="w-full"
              />
            </div>
          </div>

          <SubmitButton>Save API Keys</SubmitButton>
        </form>
      </FormProvider>
    </section>
  )
}
