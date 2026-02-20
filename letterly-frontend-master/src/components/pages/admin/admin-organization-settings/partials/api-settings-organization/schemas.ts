import * as yup from 'yup'
import { FORM_FIELD, FORM_LABEL } from './consts'

export const API_KEYS_ORGANIZATION_SCHEMA = yup.object().shape({
  [FORM_FIELD.OPEN_AI_KEY]: yup.string().label(FORM_LABEL[FORM_FIELD.OPEN_AI_KEY]),
  [FORM_FIELD.WORDPRESS_API_ENABLED]: yup
    .boolean()
    .strict()
    .label(FORM_LABEL[FORM_FIELD.WORDPRESS_API_ENABLED])
    .required(),
  [FORM_FIELD.WORDPRESS_API_KEY]: yup.string().label(FORM_LABEL[FORM_FIELD.WORDPRESS_API_KEY]),
  [FORM_FIELD.WORDPRESS_API_URL]: yup
    .string()
    .label(FORM_LABEL[FORM_FIELD.WORDPRESS_API_URL])
    .url(),
  [FORM_FIELD.FRONTEND_URL]: yup.string().label(FORM_LABEL[FORM_FIELD.FRONTEND_URL]).url(),
  [FORM_FIELD.WORDPRESS_IN_API_KEY]: yup
    .string()
    .label(FORM_LABEL[FORM_FIELD.WORDPRESS_IN_API_KEY]),
  [FORM_FIELD.STRIPE_SECRET_KEY]: yup.string().label(FORM_LABEL[FORM_FIELD.STRIPE_SECRET_KEY]),
  [FORM_FIELD.STRIPE_WEBHOOK_SECRET]: yup
    .string()
    .label(FORM_LABEL[FORM_FIELD.STRIPE_WEBHOOK_SECRET])
})
