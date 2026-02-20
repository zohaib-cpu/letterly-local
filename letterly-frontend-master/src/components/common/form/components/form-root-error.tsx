import React from 'react'
import { useFormState } from 'react-hook-form'
import ErrorMessage from './error-message'
import { cn } from '@/utils/cn'

type FormErrorType = {
  className?: string
}

export const FormRootError = ({ className }: FormErrorType) => {
  const { errors, isSubmitted } = useFormState()

  if (!isSubmitted) {
    return null
  }

  const rootError = errors?.root?.message
  const hasFieldErrors = Object.keys(errors).length > 0 && !errors.root

  if (!rootError && !hasFieldErrors) {
    return null
  }

  return (
    <ErrorMessage className={cn(className)}>
      {rootError || 'Please review all fields and try again.'}
    </ErrorMessage>
  )
}
