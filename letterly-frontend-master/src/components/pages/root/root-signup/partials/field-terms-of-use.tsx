import React from 'react'
import { useFormContext } from 'react-hook-form'
import ErrorMessage from '../../../../common/form/components/error-message'
import { FormCheckbox } from '../../../../common/form/components/form-checkbox'
import { FORM_FIELD } from '../consts'

export const FieldTermsOfUse = () => {
  const {
    formState: { errors }
  } = useFormContext()

  return (
    <div className="flex flex-row items-center">
      <FormCheckbox
        name={FORM_FIELD.TERMS_ACCEPTED}
        wrapperClass="flex items-center gap-2 flex-row-reverse justify-end items-center"
        displayError={false}
        label={
          <div>
            I agree with{' '}
            <a
              href="https://www.letterly.io/terms-of-service"
              className="text-primary"
              target="_blank"
              rel="noopener noreferrer"
            >
              Terms of use*
            </a>
          </div>
        }
      />
      {errors.terms_accepted && (
        <ErrorMessage className="ml-2">{errors.terms_accepted?.message as string}</ErrorMessage>
      )}
    </div>
  )
}
