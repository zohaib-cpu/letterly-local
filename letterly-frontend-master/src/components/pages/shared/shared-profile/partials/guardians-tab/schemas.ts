import * as yup from 'yup'
import { FORM_FIELD, FORM_LABEL } from '../consts'
import { CityDto, CountryDto, PostalCodeDto, StateProvinceDto } from '@/services/LetterlyApi'
import { phoneNumberSchema } from '@/utils/validation/yup-schemas'
import { SHARED_FORM_FIELD } from '@/components/common/form/shared-form-fields/consts'

export const GUARDIANS_FORM_SCHEMA = yup
  .object({
    [FORM_FIELD.GUARDIAN_ID]: yup.number().label(FORM_LABEL[FORM_FIELD.GUARDIAN_ID]),
    [FORM_FIELD.PRIMARY_CONTACT]: yup.boolean().label(FORM_LABEL[FORM_FIELD.PRIMARY_CONTACT]),
    [FORM_FIELD.RELATIONSHIP]: yup
      .mixed<{ label: string; id: number; value: number }>()
      .label(FORM_LABEL[FORM_FIELD.RELATIONSHIP])
      .required(),
    [FORM_FIELD.FIRST_NAME]: yup.string().label(FORM_LABEL[FORM_FIELD.FIRST_NAME]).required(),
    [FORM_FIELD.LAST_NAME]: yup.string().label(FORM_LABEL[FORM_FIELD.LAST_NAME]).required(),
    [FORM_FIELD.EMAIL]: yup.string().label(FORM_LABEL[FORM_FIELD.EMAIL]).email().required(),
    [SHARED_FORM_FIELD.PHONE_NUMBER]: phoneNumberSchema,
    [FORM_FIELD.STREET]: yup.string().label(FORM_LABEL[FORM_FIELD.STREET]).required(),
    [FORM_FIELD.CITY]: yup.mixed<CityDto>().label(FORM_LABEL[FORM_FIELD.CITY]).required(),
    [FORM_FIELD.POSTAL_CODE]: yup
      .mixed<PostalCodeDto>()
      .label(FORM_LABEL[FORM_FIELD.POSTAL_CODE])
      .required(),
    [FORM_FIELD.STATE_PROVINCE]: yup
      .mixed<StateProvinceDto>()
      .label(FORM_LABEL[FORM_FIELD.STATE_PROVINCE])
      .required(),
    [FORM_FIELD.COUNTRY]: yup.mixed<CountryDto>().label(FORM_LABEL[FORM_FIELD.COUNTRY]).required()
  })
  .required()
