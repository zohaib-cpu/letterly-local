import * as yup from 'yup'
import { FORM_FIELD, FORM_LABEL } from './consts'

export const isValidHexColor = (color: string) => {
  const hexRegex = /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/

  const hexAlphaRegex = /^#([A-Fa-f0-9]{8}|[A-Fa-f0-9]{4})$/

  return hexRegex.test(color) || hexAlphaRegex.test(color)
}

// Custom Yup test for HEX colors (with or without alpha)
const hexColorValidator = yup.string().test({
  name: 'is-valid-hex-color',
  message: '${path} must be a valid HEX color or HEX color with alpha',
  test: (value) => {
    if (!value) return true
    return isValidHexColor(value)
  }
})

export const COLOR_ORGANIZATION_SCHEMA = yup
  .object({
    [FORM_FIELD.PRIMARY]: hexColorValidator.label(FORM_LABEL[FORM_FIELD.PRIMARY]),
    [FORM_FIELD.SECONDARY]: hexColorValidator.label(FORM_LABEL[FORM_FIELD.SECONDARY]),
    [FORM_FIELD.GRAY_500]: hexColorValidator.label(FORM_LABEL[FORM_FIELD.GRAY_500]),
    [FORM_FIELD.GRADIENT_MAIN_START]: hexColorValidator.label(
      FORM_LABEL[FORM_FIELD.GRADIENT_MAIN_START]
    ),
    [FORM_FIELD.GRADIENT_MAIN_END]: hexColorValidator.label(
      FORM_LABEL[FORM_FIELD.GRADIENT_MAIN_END]
    ),
    [FORM_FIELD.BODY]: hexColorValidator.label(FORM_LABEL[FORM_FIELD.BODY])
  })
  .required()
