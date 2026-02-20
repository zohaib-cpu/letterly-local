import { Button, ButtonProps } from 'components/ui/button'
import React, { forwardRef } from 'react'
import { useFormContext } from 'react-hook-form'

type SubmitButtonProps = ButtonProps & {
  isDirtyInitialDisabled?: boolean
  disableOnServerErrors?: boolean
}

export const SubmitButton = forwardRef<HTMLButtonElement | null, SubmitButtonProps>(
  (props, ref) => {
    const {
      children,
      isDirtyInitialDisabled = false,
      disableOnServerErrors = false,
      ...restProps
    } = props
    const { formState } = useFormContext()

    const { isDirty, errors } = formState

    const hasValidationErrors = Object.entries(errors).some(
      ([key, error]) => key !== 'root' && error?.type && error?.message
    )

    const hasServerErrors = errors.root && Object.keys(errors.root).length > 0

    const hasErrors = disableOnServerErrors
      ? hasValidationErrors || hasServerErrors
      : hasValidationErrors

    const isDisabled =
      formState.isSubmitting || (isDirtyInitialDisabled && !isDirty) || hasErrors || props.disabled

    return (
      <Button
        ref={ref}
        type="submit"
        {...restProps}
        isLoading={formState.isSubmitting}
        disabled={isDisabled}
        title={hasErrors ? 'Please fix validation errors before submitting' : undefined}
      >
        {children}
      </Button>
    )
  }
)
