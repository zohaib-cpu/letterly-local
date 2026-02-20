import * as yup from 'yup'
import { FORM_FIELD } from './consts'

const MAX_CSS_SIZE = 400 * 1024

const validateCssSyntax = (css: string): boolean => {
  const openBraces = (css.match(/{/g) || []).length
  const closeBraces = (css.match(/}/g) || []).length

  const hasUnfinishedRules = /[^{}]+{[^{}]*$/.test(css)

  return openBraces === closeBraces && !hasUnfinishedRules
}

export const CUSTOM_CSS_FIELD_SCHEMA = yup
  .string()
  .test('css-size', 'CSS cannot exceed 400KB', (value) => !value || value.length <= MAX_CSS_SIZE)
  .test(
    'css-syntax',
    'CSS contains syntax errors (e.g. unclosed braces)',
    (value) => !value || validateCssSyntax(value)
  )

export const CUSTOM_CSS_SCHEMA = yup.object({
  [FORM_FIELD.CUSTOM_CSS]: CUSTOM_CSS_FIELD_SCHEMA
})
