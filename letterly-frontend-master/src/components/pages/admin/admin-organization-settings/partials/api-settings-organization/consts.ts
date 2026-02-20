export const FORM_FIELD = {
  OPEN_AI_KEY: 'openAiKey',
  WORDPRESS_API_ENABLED: 'wordpressApiEnabled',
  WORDPRESS_API_KEY: 'wordpressApiKey',
  WORDPRESS_API_URL: 'wordpressApiUrl',
  WORDPRESS_IN_API_KEY: 'wordpressInApiKey',
  STRIPE_SECRET_KEY: 'stripeSecretKey',
  STRIPE_WEBHOOK_SECRET: 'stripeWebhookSecret',
  FRONTEND_URL: 'frontendUrl'
} as const

export const FORM_LABEL = {
  [FORM_FIELD.OPEN_AI_KEY]: 'OpenAI API Key',
  [FORM_FIELD.WORDPRESS_API_ENABLED]: 'Enable WordPress API',
  [FORM_FIELD.WORDPRESS_API_KEY]: 'WordPress API Key',
  [FORM_FIELD.WORDPRESS_API_URL]: 'WordPress API URL',
  [FORM_FIELD.WORDPRESS_IN_API_KEY]: 'WordPress InAPI Key',
  [FORM_FIELD.STRIPE_SECRET_KEY]: 'Stripe Secret Key',
  [FORM_FIELD.STRIPE_WEBHOOK_SECRET]: 'Stripe Webhook Secret',
  [FORM_FIELD.FRONTEND_URL]: 'Frontend URL'
}

export const FORM_PLACEHOLDER = {
  [FORM_FIELD.OPEN_AI_KEY]: 'Enter OpenAI API Key',
  [FORM_FIELD.WORDPRESS_API_KEY]: 'Enter WordPress API Key',
  [FORM_FIELD.WORDPRESS_API_URL]: 'Enter WordPress API URL',
  [FORM_FIELD.WORDPRESS_IN_API_KEY]: 'Enter WordPress InAPI Key',
  [FORM_FIELD.STRIPE_SECRET_KEY]: 'Enter Stripe Secret Key',
  [FORM_FIELD.STRIPE_WEBHOOK_SECRET]: 'Enter Stripe Webhook Secret',
  [FORM_FIELD.FRONTEND_URL]: 'Enter Frontend URL'
}
